// Renders the top navigation.
export function renderTopbar(state){
  return `
    <div class="topbar">
      <nav class="tabs" aria-label="Main navigation">
        <button class="${state.screen==='today'?'active':''}" aria-current="${state.screen==='today'?'page':'false'}" data-action="go-tab" data-tab="today">Today</button>
        <button class="${state.screen==='plan'?'active':''}" aria-current="${state.screen==='plan'?'page':'false'}" data-action="go-tab" data-tab="plan">Plan</button>
      </nav>
    </div>
  `;
}