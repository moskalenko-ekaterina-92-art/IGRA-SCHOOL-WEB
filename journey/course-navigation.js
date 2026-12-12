// Navigation describes the destination in the current route, not a promise
// left over from the order in which a lesson was originally authored.
export function pageEntryLabel(t){
 if(!t||t.type==='c-complete')return 'Завершить урок';
 if(t.id==='REPEAT-done')return 'Закончить повторение';
 if(t.type==='c-write')return 'Написать иероглиф';
 if(t.soundPanel)return 'Знакомимся со звуками';
 if(t.strokeLesson||t.adventureScene?.phase==='strokes')return 'Знакомимся с чертами';
 if(t.numberPanel||t.numberIntro||t.sportsNumberIntro)return 'Знакомимся с числами';
 if(t.meaning||t.type==='c-learn')return 'Узнать новое слово';
 if(t.adventureScene?.phase==='outcome')return 'Посмотреть итог';
 if(t.type==='c-grammar'||t.ageBoard||t.ownershipModel||t.clubGrammar||t.lateTeaching)return 'Посмотреть объяснение';
 if(t.sceneLesson||t.model?.length)return 'Посмотреть пример';
 if(t.type==='c-reference')return 'Открыть подсказку';
 if(t.type==='c-game'||t.magic||t.expressGame||['c-race','c-maze','c-shoot','c-catch','c-memory'].includes(t.type))return 'Начать игру';
 if(t.type==='c-dialogue')return 'Составить диалог';
 if(t.type==='c-build')return 'Собрать фразу';
 if(t.type==='c-speak')return 'Произнести реплику';
 if(t.type==='c-explore')return 'Исследовать предметы';
 if(['c-choice','c-search','c-count','c-inventory','c-pack','c-scene','c-lantern'].includes(t.type))return 'Выполнить задание';
 return 'Продолжить историю';
}

export function routeNavigation(task,destination,{returnToLesson=false}={}){
 const group=t=>t?.expressGame?.mission||t?.magic?.group||t?.catalogGroup;
 const sameRun=group(task)&&group(task)===group(destination)&&task.type===destination.type;
 return {
  label:returnToLesson?'Вернуться к уроку':sameRun?'Следующий вопрос':pageEntryLabel(destination),
  destinationId:destination?.id||null,
  destinationType:destination?.type||null,
  arrivalLabel:pageEntryLabel(task)
 };
}

export function syncNavigationButtons(stage,task,state){
 if(!task?.navigation)return;
 for(const button of stage.querySelectorAll('[data-do="c-next"],[data-do="c-ack"]')){
  const acknowledgement=button.dataset.do==='c-ack';
  // Correct answers have already advanced the cursor. A failed answer stays
  // on the current question. Pause, check and in-game action buttons are separate.
  const label=acknowledgement
   ?state.feedback?.correct?task.navigation.arrivalLabel:state.feedback?.magicTask?.magic?.kind==='platform'?'Начать подъём сначала':'Попробовать ещё раз'
   :task.navigation.label;
  button.textContent=label;
  button.setAttribute('aria-label',label);
  button.dataset.destination=acknowledgement?task.id:task.navigation.destinationId||'';
 }
}
