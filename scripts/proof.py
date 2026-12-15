"""Real Stellar testnet proof for OrbitGrade.

Creates buyer and seller testnet accounts through Friendbot, pays the quoted
1 XLM with a hash memo binding the exact evaluation request, then reads the
transaction back from Horizon. Secret keys stay in this process only and are
never written to disk or printed.
"""
import hashlib, json, sys, urllib.request
from stellar_sdk import Asset, Keypair, Network, Server, TransactionBuilder

HORIZON = "https://horizon-testnet.stellar.org"
REQUEST = {
    "task": "grade four agent answers",
    "answer": "recorded run",
    "nonce": "orbit2026proof",
}
canonical = json.dumps(REQUEST, sort_keys=True, separators=(",", ":"))
# core.js canonicalRequest uses JSON.stringify with sorted keys and no spaces
memo_hash = hashlib.sha256(canonical.encode()).digest()

def friendbot(pub):
    req = urllib.request.Request(f"https://friendbot.stellar.org?addr={pub}", headers={"User-Agent": "orbitgrade-proof/1.0"})
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.status

buyer, seller = Keypair.random(), Keypair.random()
print("buyer", buyer.public_key)
print("seller", seller.public_key)
print("friendbot buyer", friendbot(buyer.public_key))
print("friendbot seller", friendbot(seller.public_key))

server = Server(HORIZON)
account = server.load_account(buyer.public_key)
tx = (
    TransactionBuilder(account, Network.TESTNET_NETWORK_PASSPHRASE, base_fee=100)
    .append_payment_op(seller.public_key, Asset.native(), "1")
    .add_hash_memo(memo_hash)
    .set_timeout(120)
    .build()
)
tx.sign(buyer)
resp = server.submit_transaction(tx)
print("tx hash", resp["hash"], "ledger", resp["ledger"])

proof = {
    "network": "stellar testnet",
    "buyer": buyer.public_key,
    "seller": seller.public_key,
    "priceXlm": "1.0000000",
    "request": REQUEST,
    "memoHashHex": memo_hash.hex(),
    "txHash": resp["hash"],
    "ledger": resp["ledger"],
    "explorer": f"https://stellar.expert/explorer/testnet/tx/{resp['hash']}",
}
with open("examples/proof.json", "w") as f:
    json.dump(proof, f, indent=2)
print(json.dumps(proof, indent=2))
