// @order 0015
// 표정: 위기 > 직전 실패 > 새 장면의 무거운 기본 표정 > 들어설 때 생긴 일 > 직전 좋은 결과 > 아슬아슬한 자원 > 장면 기본
function stageMood(){if(view==='ending')return end==='Hopeful Road'?'hopeful':end==='Broken Road'?'sad':'determined';if(view!=='play')return 'neutral';const low=Math.min(...stats),ev=RUN[step];const base=(EVMOOD[SID]||{})[ev?.id]||(step===9?'determined':'neutral');
if(low<=CUR.limit+8)return 'sad';if(lastOutcome?.risk==='fail')return 'sad';if(['worried','sad','determined'].includes(base))return base;if(lastNote)return 'worried';if(lastOutcome&&(lastOutcome.risk==='ok'||(lastOutcome.hope>=8&&lastOutcome.sum>=0)))return 'hopeful';if(low<=CUR.limit+16)return 'worried';return base}

// @order 0016
function playActor(){if(!EXPR[SID])return stageActor();const m=stageMood();return __LR_TEMPLATE__("src/components/character/playActor.html")}

// @order 0052
function stageActor(){if(SID===13)return rigActor();return __LR_TEMPLATE__("src/components/character/stageActor.html")}
