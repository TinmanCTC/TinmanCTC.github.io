---
permalink: /DM_IG/Javascript/Interface/Builders/StorePanels.js
title: "Data Miner Idle Game"
layout: page
---
/**
 * ../Interface/Builders/StorePanels.js
 * 
 * 
 */
 
import { emitEvent, onEvent } from "/DM_IG/Javascript/Engine/eventManager.js";
import { gameState, checkUnlocks } from "/DM_IG/Javascript/Engine/stateManager.js";
import { brokerInstances, brokerManager } from "/DM_IG/Javascript/Subsystems/Brokers.js";
import { resourceManager } from "/DM_IG/Javascript/Subsystems/Resources.js";
import { BROKERS_ID } from "/DM_IG/Javascript/Data/Brokers.js";
import { buildingInstances, buildingManager } from "/DM_IG/Javascript/Subsystems/Buildings.js";
import { BLDG_IDS, BLDG_DEFS } from "/DM_IG/Javascript/Data/Buildings.js";
import { INTERFACE_DEFS, INTERFACE_ID } from "/DM_IG/Javascript/Interface/Components.js";
import { addComponent } from "/DM_IG/Javascript/Interface/UI.js";

function addStoreRow(bldg) {
	const row = createStoreRow(bldg);
	
	// add event listener once and only once if bldg = 0 (first building unlock)
	if (bldg == BLDG_IDS.PUNCHCARD) {
		document.getElementById("building-list").addEventListener("click",
			e => {
				let retVal = -1;
				
				if (e.target.matches(".bldg-shop-btn")) {
					if (e.target.dataset.op == "Buy") {
						buildingManager.buyBuilding(e.target.dataset.bldgID, e.target.dataset.amt);
						retVal = 1;
					}
					
					if (e.target.dataset.op == "Sell" ) {
						buildingManager.sellBuilding(e.target.dataset.bldgID, e.target.dataset.amt);
						retVal = 2;
					}
				}
				
				console.log("Store Button Click Listener retVal: " + retVal);
				return retVal;
			});
	}
	
	document.getElementById("building-list").appendChild(row);
}

export function createStoreRow(bldg) {
	const bldgCost = buildingManager.getBuyCost(bldg);
	
	const row = document.createElement("div");
	row.classList.add("store-display");
	row.id = buildingInstances[bldg].ui.shopID;
	
	const labelSpan = document.createElement("span");
	labelSpan.id = buildingInstances[bldg].ui.shopPnlID;
	labelSpan.textContent = buildingInstances[bldg].ui.shopDescriptor;
	
	const costSpan = document.createElement("span");
	costSpan.id = buildingInstances[bldg].ui.costPnlID;
	costSpan.textContent = "$" + bldgCost.toFixed(2) + "]: ";
	
	const qtySpan = document.createElement("span");
	qtySpan.id = buildingInstances[bldg].ui.qtyPnlID;
	qtySpan.textContent = buildingInstances[bldg].quantity;
	
	const buyBtn = document.createElement("button");
	const sellBtn = document.createElement("button");
	
	buyBtn.classList.add("bldg-shop-btn");
	buyBtn.id = buildingInstances[bldg].ui.buyBtnID;
	buyBtn.textContent = "Buy";
	buyBtn.dataset.bldgID = bldg;
	buyBtn.dataset.op = "Buy";
	buyBtn.dataset.amt = 1;
	
	sellBtn.classList.add("bldg-shop-btn");
	sellBtn.id = buildingInstances[bldg].ui.sellBtnID;
	sellBtn.textContent = "Sell";
	sellBtn.dataset.bldgID = bldg;
	sellBtn.dataset.op = "Sell";
	sellBtn.dataset.amt = 1;
	
	row.appendChild(labelSpan);
	row.appendChild(costSpan);
	row.appendChild(qtySpan);
	row.appendChild(buyBtn);
	row.appendChild(sellBtn);
	
	return row;
}

function addStoreButtons(bldg) {
	let retVal = -1;
	let storeBuyBtn = document.getElementById(buildingInstances[bldg].ui.buyBtnID);
	let storeSellBtn = document.getElementById(buildingInstances[bldg].ui.sellBtnID);
	let storePnlLbl = document.getElementById(buildingInstances[bldg].ui.shopPnlID);
	let storePnlQty = document.getElementById(buildingInstances[bldg].ui.qtyPnlID);
	let cstPnl = document.getElementById(buildingInstances[bldg].ui.costPnlID)
	
	storePnlLbl.innerHTML = buildingInstances[bldg].ui.shopDescriptor;
	storePnlQty.innerHTML = buildingInstances[bldg].quantity;	
	cstPnl.innerHTML = "$" + (buildingManager.getBuyCost(bldg)).toFixed(2) + "]: ";
	
	storeBuyBtn.dataset.bldgID = bldg;
	storeBuyBtn.dataset.op = "Buy";
	storeBuyBtn.dataset.amt = 1;
	storeSellBtn.dataset.bldgID = bldg;
	storeSellBtn.dataset.op = "Sell";
	storeSellBtn.dataset.amt = 1;
	
	// Initialize event listener for all store buttons once on initial building unlock
	if (bldg == BLDG_IDS.PUNCHCARD) {
		document.getElementById("building-list").addEventListener("click",
		e => {
			
		});
		
		
	}
	retVal = bldg;
	
	
	return retVal;
}

function addStoreText(bldg) {
	const storeLbl = document.getElementById(buildingInstances[bldg].ui.shopPnlID);
	const storeQty = document.getElementById(buildingInstances[bldg].ui.qtyPnlID);
	
	storeLbl.innerHTML = buildingInstances[bldg].ui.shopDescriptor;
	storeQty.innerHTML = buildingInstances[bldg].quantity;
}