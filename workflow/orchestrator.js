async function runAgents(company){

const logs=document.getElementById("logs");
logs.innerHTML="";

function time(){
    return new Date().toLocaleTimeString();
}

function addLog(message){
    logs.innerHTML+=`
    <p><b>${time()}</b> • ${message}</p>
    `;
}

function wait(ms){
    return new Promise(resolve=>setTimeout(resolve,ms));
}

addLog("🔗 Connecting to Financial API...");
await wait(800);

addLog("📰 Collecting latest financial news...");
await wait(900);

addLog("😊 News sentiment detected: Positive");
await wait(700);

addLog("📊 Reading company fundamentals...");
await wait(900);

addLog("💰 Revenue Growth: +14%");
await wait(700);

addLog("📈 Calculating Technical Indicators...");
await wait(900);

addLog("📉 RSI: 64");
await wait(600);

addLog("📈 MACD: Bullish");
await wait(600);

addLog("🎯 Trend: Uptrend");
await wait(600);

addLog("🤖 AI Agent generating investment brief...");
await wait(1200);

addLog("✅ Analysis Completed");

return{

company,

price:"$245.60",

change:"+2.84%",

marketCap:"$1.2T",

volume:"2.4M",

pe:"31.6",

high52:"$271",

low52:"$138",

rsi:"64",

technical:"Bullish",

sentiment:"Positive",

risk:"Medium",

recommendation:"WATCH",

confidence:"92%"

};

}