// Two tiny ShowMor excerpts with synthetic dependencies. Not a server.
const PANEL_META = Object.freeze({
  showings: { id: 'showings', name: 'Showings', component: 'ShowingsPanel' }
});
const buildPublicPromotionPresentation = promotion => ({ label: promotion.label });
const renderPublicPromotion = presentation => presentation.label;
export function publicPromotionMarkup(promotion) {
  return promotion ? renderPublicPromotion(buildPublicPromotionPresentation(promotion)) : '';
}
export function makeTab(panelId) {
  const panel = PANEL_META[panelId];
  return {
    type: "tab",
    id: panel.id,
    name: panel.name,
    component: panel.component,
    enableClose: true,
    enableFloat: false,
    config: { panelId }
  };
}
