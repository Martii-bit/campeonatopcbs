// admin.js - controls admin form actions
const ADMIN_KEY = 'brawl_camp_v1';
function load(){ return JSON.parse(localStorage.getItem(ADMIN_KEY) || JSON.stringify({})); }
function save(obj){ localStorage.setItem(ADMIN_KEY, JSON.stringify(obj)); }

function getState(){ try{ const raw = localStorage.getItem(ADMIN_KEY); if(!raw) { return null; } return JSON.parse(raw);}catch(e){console.error(e); return null;}}

// Use the app's defaults if none exist
function getFullState(){ const raw = localStorage.getItem(ADMIN_KEY); if(!raw) return null; return JSON.parse(raw); }

document.addEventListener('DOMContentLoaded', ()=>{
  // populate config fields from state or defaults
  const raw = localStorage.getItem('brawl_camp_v1');
  if(!raw) { alert('Ainda não há dados no localStorage — as páginas usam valores default. Use Salvar Config para criar.'); }
  const s = raw ? JSON.parse(raw) : null;
  document.getElementById('cfg-coins').value = s?.coins ?? 300;
  document.getElementById('cfg-gems').value = s?.gems ?? 40;
  document.getElementById('cfg-betcost').value = s?.betCost ?? 20;

  document.getElementById('save-config')?.addEventListener('click', ()=>{
    const state = s || {};
    state.coins = Number(document.getElementById('cfg-coins').value) || 0;
    state.gems = Number(document.getElementById('cfg-gems').value) || 0;
    state.betCost = Number(document.getElementById('cfg-betcost').value) || 10;
    // ensure arrays exist
    state.matches = state.matches || [];
    state.rewards = state.rewards || [];
    state.bets = state.bets || [];
    state.leaderboard = state.leaderboard || [];
    localStorage.setItem('brawl_camp_v1', JSON.stringify(state));
    alert('Config salva');
  });

  document.getElementById('reset-data')?.addEventListener('click', ()=>{
    if(!confirm('Resetar todos os dados e voltar a defaults?')) return;
    localStorage.removeItem('brawl_camp_v1');
    alert('Dados resetados — recarregue as páginas para aplicar');
  });

  document.getElementById('add-match')?.addEventListener('click', ()=>{
    const teamA = document.getElementById('m-team-a').value || 'Team A';
    const teamB = document.getElementById('m-team-b').value || 'Team B';
    const starts = Number(document.getElementById('m-starts').value) || (Date.now()+3600000);
    const oddA = Number(document.getElementById('m-odd-a').value) || 1.8;
    const oddB = Number(document.getElementById('m-odd-b').value) || 1.9;
    const raw = localStorage.getItem('brawl_camp_v1');
    const state = raw ? JSON.parse(raw) : null;
    if(!state){ alert('Salve a config primeiro para criar estado.'); return; }
    const id = Date.now();
    state.matches.push({id, teams:[teamA,teamB], starts, odds:[oddA,oddB]});
    localStorage.setItem('brawl_camp_v1', JSON.stringify(state));
    alert('Partida adicionada — recarregue a página de Predictions para ver');
  });

  document.getElementById('add-reward')?.addEventListener('click', ()=>{
    const name = document.getElementById('r-name').value || 'Nova Recompensa';
    const gems = Number(document.getElementById('r-gems').value) || 0;
    const coins = Number(document.getElementById('r-coins').value) || 0;
    const stock = Number(document.getElementById('r-stock').value) || 1;
    const raw = localStorage.getItem('brawl_camp_v1');
    const state = raw ? JSON.parse(raw) : null;
    if(!state){ alert('Salve a config primeiro para criar estado.'); return; }
    const id = Date.now();
    const cost = {};
    if(gems>0) cost.gems = gems;
    if(coins>0) cost.coins = coins;
    state.rewards.push({id, name, cost, stock});
    localStorage.setItem('brawl_camp_v1', JSON.stringify(state));
    alert('Recompensa adicionada — recarregue a página de Rewards para ver');
  });
});
