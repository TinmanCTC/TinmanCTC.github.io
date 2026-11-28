---
permalink: /DM_IG/Javascript/Interface/uiManager.js
title: "Data Miner Idle Game"
layout: page
---
/**
 * ../Interface/uiManager.js
 * Responsible for DOM caching, UI refresh, view handling, descriptive text,
 * 		animation triggers, and notification dispatching.
 */

import { emitEvent, onEvent } from "/DM_IG/Javascript/Engine/eventManager.js";
import { gameState, checkUnlocks } from "/DM_IG/Javascript/Engine/stateManager.js";
import { brokerInstances, brokerManager } from "/DM_IG/Javascript/Subsystems/Brokers.js";
import { BROKERS_ID } from "/DM_IG/Javascript/Data/Brokers.js";
import { buildingInstances, buildingManager } from "/DM_IG/Javascript/Subsystems/Buildings.js";
import { BLDG_IDS, BLDG_DEFS } from "/DM_IG/Javascript/Data/Buildings.js";
import { INTERFACE_DEFS, INTERFACE_ID } from "/DM_IG/Javascript/Interface/Components.js";
import { initBldgUpgrPnl, createBldgUpgrPnl, createBldgUpgrRow, addBldgUpgrPnl } from "/DM_IG/Javascript/Interface/Builders/UpgradePanels.js";
import { UPGR_DEFS } from "/DM_IG/Javascript/Data/Upgrades.js";
import { resourceManager } from "/DM_IG/Javascript/Subsystems/Resources.js";
 
export class UIManager {
	constructor()
	{
		this.elmnt = { };
		this.elmnt.bldgs = [];
		this.flags = {
			money: false,
			bits: false,
			watts: false,
			buildings: false,
			shop: false,
			upgrades: false,
			research: false,
			brokers: false,
			click: false
		};
	}
	
	// Loads all necessary DOM elements
	// All. Of. Them.
	cacheElements() {
		// Resource Views
		this.elmnt.cash = document.getElementById("Resource_Cash");
		this.elmnt.bits = document.getElementById("Resource_Bits");
		this.elmnt.watts = document.getElementById("Resource_Watts");
		
		// Buildings
		this.elmnt.bldgs[0].prodBtnID = document.getElementById(buildingInstances[0].ui.elementID);
		this.elmnt.bldgs[0].descPnlID = document.getElementById(buildingInstances[0].ui.descID);
		this.elmnt.bldgs[0].buyBtnID = document.getElementById(buildingInstances[0].ui.buyBtnID);
		this.elmnt.bldgs[0].sellBtnID = document.getElementById(buildingInstances[0].ui.sellBtnID);
		this.elmnt.bldgs[0].storeID = document.getElementById(buildingInstances[0].ui.storeID);
		this.elmnt.bldgs[0].storePnlID = document.getElementById(buildingInstances[0].ui.shopPnlID);
		this.elmnt.bldgs[0].costPnlID = document.getElementById(buildingInstances[0].ui.costPnlID);
		
		
		// Brokers
		this.elemnt.brkrs[0].btnID = document.getElementById(brokerInstances[0].ui.elementID);

		// Upgrades
		this.elmnt.bldgs[0].upgrPnlID = document.getElementById(buildingInstances[0].ui.upgrPnlID);

		
		// Research 
		
		
		// etc...
	}
	
	cacheObject(target, sourceID) {
		let retVal = -1;
		
		switch (target) {
			case "buildings":
				this.elmnt.bldgs[sourceID].prodBtnID = document.getElementById(buildingInstances[sourceID].ui.elementID);
				this.elmnt.bldgs[sourceID].buyBtnID = document.getElementById(buildingInstances[sourceID].ui.elementID);
				this.elmnt.bldgs[sourceID].sellBtnID = document.getElementById(buildingInstances[sourceID].ui.elementID);
				this.elmnt.bldgs[sourceID].storeID = document.getElementById(buildingInstances[sourceID].ui.elementID);
				
				retVal = 1;
				break;
			case "brokers":
				this.elmnt.brkrs[sourceID].btnID = document.getElementById(brokerInstances[sourceID].ui.elementID);
			
				retVal = 2;
				break;
			default: 
				retVal = -2;
		}
		
		return retVal;
	}
	
	// Calls the appropriate Builder functions
	initViews() {	// Default to production view
		// Initialize resource panels
		
		// Initialize building and store panels
		
		// Initalize 
	}
	
	setFlag(type, id) {
		
		switch (type) {
			case "buildingClicked":
				this.flags.buildings = true;
				this.flags.click = true;
				break;
			case "production":
				this.flags.buildings = true;
				break;
			case "brokers":
				this.flags.brokers = true;
				break;
			case "resource":
				if (id == 0) { this.flags.money = true; }
				if (id == 1) { this.flags.bits = true; }
				if (id == 2) { this.flags.watts = true; }
				
				break;
			default:
		}
		
	}
	
	requestRefresh() {
		
	}
}

export const uiManager = new UIManager();


function formatMoney(amt) {
	let retVal = amt.toExponential();

	return retVal;
}

function formatBits(amt) {
	let retVal = amt.toExponential();

	return retVal;
}

function formatPower(amt) {
	let retVal = amt.toFixed(2);
	
	return retVal;
}


