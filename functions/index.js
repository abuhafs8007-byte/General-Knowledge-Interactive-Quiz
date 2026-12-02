const { createHash } = require('node:crypto');
const { initializeApp } = require('firebase-admin/app');
const { getFirestore } = require('firebase-admin/firestore');
const { HttpsError, onCall } = require('firebase-functions/v2/https');

initializeApp();

const db = getFirestore();
const functionOptions = {
    region: 'us-central1',
    enforceAppCheck: true
};

function normalizeStudentId(value) {
    return typeof value === 'string' ? value.trim().toUpperCase() : '';
}

exports.verifyStudentId = onCall(functionOptions, async request => {
    const studentId = normalizeStudentId(request.data && request.data.studentId);
    if (!studentId || studentId.length > 100 || studentId.includes('/')) {
        throw new HttpsError('invalid-argument', 'Enter a valid Student ID.');
    }

    const studentSnapshot = await db.collection('students').doc(studentId).get();
    if (!studentSnapshot.exists) {
        throw new HttpsError('not-found', 'Student ID not found.');
    }

    const student = studentSnapshot.data();
    const name = typeof student.name === 'string' ? student.name.trim() : '';
    const className = typeof (student.className || student.class) === 'string'
        ? String(student.className || student.class).trim()
        : '';
    if (!name || !className) {
        throw new HttpsError('failed-precondition', 'The student record is incomplete.');
    }

    return { studentId, name, className };
});

exports.claimAttempt = onCall(functionOptions, async request => {
    const studentId = normalizeStudentId(request.data && request.data.studentId);
    const subjectId = request.data && request.data.subjectId;
    const attemptId = request.data && request.data.attemptId;
    if (!studentId || studentId.length > 100 || studentId.includes('/') ||
        typeof subjectId !== 'string' || !subjectId.trim() || subjectId.length > 150 || subjectId.includes('/') ||
        typeof attemptId !== 'string' || !attemptId.trim() || attemptId.length > 150) {
        throw new HttpsError('invalid-argument', 'A valid Student ID, subject, and attempt ID are required.');
    }

    const normalizedSubjectId = subjectId.trim();
    const normalizedAttemptId = attemptId.trim();
    const claimId = createHash('sha256')
        .update(`${studentId}\u0000${normalizedSubjectId}`)
        .digest('hex');
    const claimRef = db.collection('attemptClaims').doc(claimId);
    const studentRef = db.collection('students').doc(studentId);
    const subjectRef = db.collection('subjects').doc(normalizedSubjectId);

    return db.runTransaction(async transaction => {
        const [claimSnapshot, studentSnapshot, subjectSnapshot] =
            await transaction.getAll(claimRef, studentRef, subjectRef);

        if (!studentSnapshot.exists) {
            throw new HttpsError('not-found', 'Student ID not found.');
        }
        if (!subjectSnapshot.exists || subjectSnapshot.data().isEnabled === false) {
            throw new HttpsError('failed-precondition', 'This examination is not available.');
        }

        if (claimSnapshot.exists) {
            if (claimSnapshot.data().attemptId === normalizedAttemptId &&
                claimSnapshot.data().status === 'In Progress') {
                return { claimed: true, alreadyClaimed: true, claimId };
            }
            throw new HttpsError('already-exists', 'An attempt already exists for this Student ID and subject.');
        }

        transaction.create(claimRef, {
            studentId,
            subjectId: normalizedSubjectId,
            attemptId: normalizedAttemptId,
            status: 'In Progress',
            dateStarted: new Date().toISOString()
        });
        return { claimed: true, alreadyClaimed: false, claimId };
    });
});

exports.getAttemptReview = onCall(functionOptions, async request => {
    const studentId = normalizeStudentId(request.data && request.data.studentId);
    const attemptId = request.data && request.data.attemptId;
    if (!studentId || studentId.length > 100 || studentId.includes('/') ||
        typeof attemptId !== 'string' || !attemptId.trim() || attemptId.length > 150) {
        throw new HttpsError('invalid-argument', 'A valid Student ID and attempt ID are required.');
    }

    const lookupId = encodeURIComponent(studentId);
    const lookupSnapshot = await db.collection('cbtStudentIdLookup').doc(lookupId).get();
    if (!lookupSnapshot.exists) {
        throw new HttpsError('permission-denied', 'This examination review is not available.');
    }

    const lookup = lookupSnapshot.data();
    const studentRecordId = lookup.studentRecordId;
    if (lookup.lookupId !== lookupId ||
        normalizeStudentId(lookup.studentId) !== studentId ||
        normalizeStudentId(lookup.recordStudentId) !== studentId ||
        typeof studentRecordId !== 'string' || !studentRecordId.trim() || studentRecordId.includes('/')) {
        throw new HttpsError('permission-denied', 'This examination review is not available.');
    }

    const [studentSnapshot, attemptSnapshot, settingsSnapshot] = await Promise.all([
        db.collection('cbtStudents').doc(studentRecordId).get(),
        db.collection('cbtAttempts').doc(attemptId.trim()).get(),
        db.collection('cbtSettings').doc('platform').get()
    ]);
    if (!studentSnapshot.exists || !attemptSnapshot.exists) {
        throw new HttpsError('not-found', 'The submitted examination review could not be found.');
    }
    if (!settingsSnapshot.exists || settingsSnapshot.data().allowAnswerReview !== true) {
        throw new HttpsError('failed-precondition', 'Answer review is currently disabled.');
    }

    const student = studentSnapshot.data();
    const studentClass = String(student.className || student.class || '').trim();
    if (normalizeStudentId(student.studentId || student.id) !== studentId ||
        student.name !== lookup.name || studentClass !== lookup.className) {
        throw new HttpsError('permission-denied', 'This examination review is not available.');
    }

    const attempt = attemptSnapshot.data();
    const questions = attempt.questions;
    const answers = attempt.answers;
    const totalQuestions = Number(attempt.totalQuestions);
    const validSnapshot = Array.isArray(questions) &&
        Array.isArray(answers) &&
        Number.isInteger(totalQuestions) &&
        totalQuestions > 0 &&
        questions.length === totalQuestions &&
        answers.length === totalQuestions &&
        questions.every(question =>
            question &&
            typeof question.q === 'string' &&
            Array.isArray(question.opts) &&
            question.opts.length === 4 &&
            question.opts.every(option => typeof option === 'string') &&
            Number.isInteger(question.ans) &&
            question.ans >= 0 &&
            question.ans < question.opts.length
        ) &&
        answers.every(answer =>
            answer === null ||
            (Number.isInteger(answer) && answer >= 0 && answer < 4)
        );

    if (attempt.status !== 'Completed' ||
        normalizeStudentId(attempt.studentId) !== studentId ||
        attempt.studentLookupId !== lookupId ||
        !validSnapshot) {
        throw new HttpsError('permission-denied', 'This examination review is not available.');
    }

    return {
        attemptId: attemptSnapshot.id,
        questions: questions.map(({ q, opts, ans }) => ({ q, opts, ans })),
        answers
    };
});
