// Examples belong to instruction; answers in retrieval practice follow an attempt.
export const canRevealTask=(task,state)=>!task.hideAnswerUntilAttempt||(state.mistakes||[]).some(x=>x.round===(task.reviewOf||task.id));
export const canRevealRound=(game,state)=>!game.hideAnswerUntilAttempt||!!state.failures?.[state.round];
export const isMissionOutcome=feedback=>!!(feedback?.correct&&feedback.adventure&&(!feedback.magicTask||feedback.magicTask.magic.round+1>=feedback.magicTask.magic.total));
