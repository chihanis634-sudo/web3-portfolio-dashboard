// =============================
// 1. Generate Fake Wallet Address
// =============================
function generateFakeWallet() {
    const chars = "abcdef0123456789";
    let address = "0x";
    for (let i = 0; i < 40; i++) {
        address += chars[Math.floor(Math.random() * chars.length)];
    }
    return address;
}

document.getElementById("walletAddress").innerText = generateFakeWallet();


// =============================
// 2. Fake Network (You can change it)
// =============================
document.getElementById("networkName").innerText = "Ethereum Mainnet";


// =============================
// 3. Mock Data for Tokens
// =============================
const tokens = [
    { symbol: "ETH", name: "Ethereum", amount: "1.542" },
    { symbol: "USDT", name: "Tether USD", amount: "234.50" },
    { symbol: "USDC", name: "USD Coin", amount: "120.00" },
    { symbol: "MATIC", name: "Polygon", amount: "540.33" }
];

const tokenList = document.getElementById("tokenList");

tokens.forEach(token => {
    const div = document.createElement("div");
    div.classList.add("token-card");

    div.innerHTML = `
        <div class="token-header">
            <span class="token-symbol">${token.symbol}</span>
            <span class="token-name">${token.name}</span>
        </div>
        <div class="token-amount">${token.amount}</div>
    `;

    tokenList.appendChild(div);
});


// =============================
// 4. Mock Data for NFTs
// =============================
const nfts = [
    {
        image: "https://bafybeicc6h6a5lmjptt2fnqnhgyp5ejtqbyhl5t7sqq3bqgccv45swgk44.ipfs.nftstorage.link/",
        title: "Cyber Ape #411",
        collection: "Cyber Apes"
    },
    {
        image: "https://bafybeibzgn5u5cfc6e2e5qzcqs25pnlbwqguwjqtr5af7avnh3a5w5z2y4.ipfs.nftstorage.link/",
        title: "Meta Warrior #122",
        collection: "Meta Warriors"
    },
    {
        image: "https://bafybeiawe3vihxpcxfafii4pnhp3f5bah54t7gr6j6ghkljysqzslc4m5y.ipfs.nftstorage.link/",
        title: "Galaxy Birds #98",
        collection: "Galaxy Birds"
    }
];

const nftList = document.getElementById("nftList");

nfts.forEach(nft => {
    const div = document.createElement("div");
    div.classList.add("nft-card");

    div.innerHTML = `
        <img src="${nft.image}" alt="NFT">
        <div class="nft-body">
            <p class="nft-title">${nft.title}</p>
            <p class="nft-collection">${nft.collection}</p>
        </div>
    `;

    nftList.appendChild(div);
});


// =============================
// 5. Mock Recent Activity
// =============================
const activity = [
    { type: "Received", hash: "0x12ac...34bd", amount: "+0.45 ETH" },
    { type: "Sent", hash: "0x98ff...44aa", amount: "-30 USDT" },
    { type: "Minted", hash: "0xaa12...1fc3", amount: "NFT #411" },
];

const activityList = document.getElementById("activityList");

activity.forEach(act => {
    const li = document.createElement("li");
    li.classList.add("activity-item");

    li.innerHTML = `
        <span class="activity-type">${act.type}</span>
        <span class="activity-hash">${act.hash}</span>
        <span class="activity-amount">${act.amount}</span>
    `;

    activityList.appendChild(li);
});


// =============================
// 6. Theme Toggle (Dark / Light Mode)
// =============================
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light");

    // Change icon
    themeToggle.innerText =
        document.body.classList.contains("light") ? "🌙" : "🌞";
});
fetch("mock-data.json")
    .then(res => res.json())
    .then(data => {
        document.getElementById("networkName").innerText = data.wallet.network;

        data.tokens.forEach(token => {
            // ...
        });

        data.nfts.forEach(nft => {
            // ...
        });

        data.activity.forEach(act => {
            // ...
        });
    });
