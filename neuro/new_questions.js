// Integrace nové zkouškové sady (22 otázek) do stávající banky.
NEUROLOGY_DATA.modules.forEach(module => { module.questionScheme = "legacy"; });
const currentNeurologyModules = [
  ...NEW_NEUROLOGY_MODULES_1_7,
  ...NEW_NEUROLOGY_MODULES_8_12,
  ...NEW_NEUROLOGY_MODULES_13_17,
  ...NEW_NEUROLOGY_MODULES_18_22
].sort((a, b) => a.number - b.number);
currentNeurologyModules.forEach(module => { module.questionScheme = "current"; });
NEUROLOGY_DATA.modules.unshift(...currentNeurologyModules);
NEUROLOGY_DATA.meta.totalModules = NEUROLOGY_DATA.modules.length;
NEUROLOGY_DATA.meta.currentModules = 22;
NEUROLOGY_DATA.meta.totalCards = NEUROLOGY_DATA.modules.reduce((total, module) => total + (module.cards?.length || 0), 0);
NEUROLOGY_DATA.meta.totalQuizQuestions = NEUROLOGY_DATA.modules.reduce((total, module) => total + (module.quiz?.length || 0), 0);
