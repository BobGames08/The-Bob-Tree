let modInfo = {
	name: "The Bob Tree",
	id: "thebobtree",
	author: "BobGames08",
	pointsName: "points",
	modFiles: ["layers.js", "tree.js"],

	discordName: "",
	discordLink: "",
	initialStartPoints: new Decimal (10), // Used for hard resets and new players
	offlineLimit: 1,  // In hours
}

// Set your version in num and name
let VERSION = {
	num: "1.0",
	name: "Start of an Idea.",
}

let changelog = `<h1>Changelog:</h1><br>
	<h3>v1.0: Start of an Idea</h3><br>
		- Added 4 Layers.<br>
		- Added a bunch of Upgrades.<br>
		- Added Milestones.<br>
		- Added 5 Challenges.<br>
		- Added 18 Achievements.<br>
		Current End: Complete Interaction`

let winText = `Congratulations! You have reached the end and beaten this game, but for now...`

// If you add new functions anywhere inside of a layer, and those functions have an effect when called, add them here.
// (The ones here are examples, all official functions are already taken care of)
var doNotCallTheseFunctionsEveryTick = ["blowUpEverything"]

function getStartPoints(){
    return new Decimal(modInfo.initialStartPoints)
}

// Determines if it should show points/sec
function canGenPoints(){
	return true
}

// Calculate points/sec!
function getPointGen() {
	if(!canGenPoints())
		return new Decimal(0)

	let gain = new Decimal(1)
	if (hasUpgrade('p', 11)) gain = gain.times(2)
	if (hasUpgrade('p', 12)) gain = gain.times(upgradeEffect('p', 12))
	if (hasUpgrade('p', 21)) gain = gain.times(upgradeEffect('p', 21))
	if (hasUpgrade('r', 12)) gain = gain.times(1.25)
	if (hasAchievement('a', 14)) gain = gain.times(2)
	if (hasUpgrade('r', 13)) gain = gain.times(upgradeEffect('r', 13))	
	if (hasUpgrade('p', 14)) gain = gain.times(2)	
	if (hasUpgrade('p', 24)) gain = gain.times(1.2)
	if (inChallenge('c', 11)) gain = gain.times(1/(player.points.add(1).pow(0.5)))
	if (hasUpgrade('r', 22)) gain = gain.times(upgradeEffect('r', 22))
	if (hasUpgrade('p', 33)) gain = gain.times(upgradeEffect('p', 33))
	if (hasUpgrade('e', 11)) gain = gain.times(2)
	if (hasUpgrade('r', 31)) gain = gain.times(3)
	if (hasUpgrade('e', 21)) gain = gain.times(upgradeEffect('e', 21))
	if (hasUpgrade('e', 23)) gain = gain.times(3)
		
	if (inChallenge('c', 12)) gain = gain.pow(0.5)
	if (inChallenge('c', 13)) gain = gain.pow(1/3)	

	let softcapStart = new Decimal(1e9); // Point at which gain starts slowing down
    let softcapPower = new Decimal(0.5); // The lower the power, the harsher the softcap

    if (gain.gte(softcapStart)) {
        gain = softcap(gain, softcapStart, softcapPower);
    }

	return gain
}

// You can add non-layer related variables that should to into "player" and be saved here, along with default values
function addedPlayerData() { return {
}}

// Display extra things at the top of the page
var displayThings = [
	"Current Endgame: Complete Interaction"
]

// Determines when the game "ends"
function isEndgame() {
	return hasChallenge('c', 22)
}



// Less important things beyond this point!

// Style for the background, can be a function
var backgroundStyle = {

}

// You can change this if you have things that can be messed up by long tick lengths
function maxTickLength() {
	return(3600) // Default is 1 hour which is just arbitrarily large
}

// Use this if you need to undo inflation from an older version. If the version is older than the version that fixed the issue,
// you can cap their current resources with this.
function fixOldSave(oldVersion){
}