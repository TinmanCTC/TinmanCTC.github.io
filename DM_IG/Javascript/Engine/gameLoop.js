---
permalink: /DM_IG/Javascript/Engine/gameLoop.js
title: "Data Miner Idle Game"
layout: page
---
/**
 * ../Subsystems/gameLoop.js
 * 
 * 
 */
 
import { gameState } from "/DM_IG/Javascript/Engine/stateManager.js";
import { uiManager, formatMoney, formatBits, formatPower } from "/DM_IG/Javascript/Interface/uiManager.js";
import { brokerManager } from "/DM_IG/Javascript/Subsystems/Brokers.js";
import { buildingManager } from "/DM_IG/Javascript/Subsystems/Buildings.js";
import { resourceManager } from "/DM_IG/Javascript/Subsystems/Resources.js";
 
// tickRate: 100 ==> 1 tick every 100ms ==> 10 ticks / second
// tickRate: 10 ==> 1 tick every 10ms ==> 100 ticks / second
export const gameClk = {
	tick: 0,
	delta: 0,
	tickRate: 100,
	lastUpdate: performance.now()
};
 
let prevTime = Date.now();
 
export function gameLoop(delta) {
	const now = Date.now();
	const deltaTime = now - prevTime;
	 
	prevTime = now;
	 
	// Update Simulation
	updateSimulation(deltaTime);
	 
}

export function uiLoop() {
	// Update Rendering (UI)
	updateUI();
	
	requestAnimationFrame(uiLoop);
}
 
 
 // Simulation Update Functions
 // Check for data flags and process
export function updateSimulation(delta) {
	 
	if (delta > 0) {
		gameClk.tick = gameClk.tick + delta;
	} else {
		gameClk.tick++;
	}
	
	//achievementsTick(delta);
	//brokersTick(delta);
	//managersTick(delta);
	productionTick(delta);
	//researchTick(delta);
	//upgradesTick(delta);
 
	 
}
 
function achievementsTick(tock) {
	 
}
 
function productionTick(tock) {
	 buildingManager.update();
}
 
function upgradesTick(tock) {
	 
}
 
function managersTick(tock) {
	 
}
 
function brokersTick(tock) {
	 
}
 
function researchTick(tock) {
	 
}
 
 // UI Update Function
 // Reads game state and updates UI
export function updateUI() {
	let retVal = 0;
	
	if (uiManager.flags.money || uiManager.flags.bits || uiManager.flags.watts) {
		updateResourceDisplays();
		
		retVal++;
	}
	
	if (uiManager.flags.buildings) {
		updateBuildingDisplays();
		
		retVal++;
	}
	
	if (uiManager.flags.shop) {
		updateShopDisplays();
		
		retVal++;
	}
	
	if (uiManager.flags.upgrades) {
		updateUpgradeDisplays();
		
		retVal++;
	}
	
	if (uiManager.flags.brokers) {
		updateBrokerDisplays();
		
		retVal++;
	}
	
	if (uiManager.flags.research) {
		updateResearchDisplays();
		
		retVal++;
	}
	
	return retVal;
}
 
function updateResourceDisplays() {
	let retVal = 0;		// Number of values updated
	
	if (uiManager.flags.money) {
		let cash = resourceManager.getMoney();
		uiManager.elmnt.cash.textContent = formatMoney(cash);
		
		retVal++;
	}
	
	if (uiManager.flags.bits) {
		let bits = resourceManager.getBits();
		uiManager.elmnt.bits.textContent = formatBits(bits);
		
		retVal++;
	}
	
	if (uiManager.flags.watts) {
		let watts = resourceManager.getPower();
		uiManager.elmnt.cash.textContent = formatPower(watts);
		
		retVal++;
	}
	
	if (uiManager.flags.qBits) {
		
		
		retVal++;
	}
	
	return retVal;
}
	
function updateBuildingDisplays() {
	
	for (const building of buildingInstances) {
		if (building.isClicked && building.clickCooldown <= 0) {
			uiManager.elmnts.bldgs[sourceID].prodBtnID.disabled = false;
		}
		if (building.isClicked && building.clickCooldown > 0){
			uiManager.elmnts.bldgs[sourceID].prodBtnID.disabled = true;
		}
	}
}

function updateShopDisplays() {
		 
}

function updateUpgradeDisplays() {
	
}

function updateBrokerDisplays() {
	
}

function updateResearchDisplays() {
	
}