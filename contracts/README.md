# BlockLearn Certificate

`BlockLearnCertificate` is a Solidity contract that gives certificates as ERC-721 tokens. The website does not call it yet.

## Rules

- The owner is set when the contract is deployed.
- The owner adds addresses to a whitelist and removes them.
- An address on the whitelist can claim one certificate, once.
- Certificates are numbered 1, 2, 3 and so on. All of them use the same description link.

| Function | Who can call it | What it does |
|---|---|---|
| `addToWhitelist(address)` | Owner | Allows one address |
| `addToWhitelist(address[])` | Owner | Allows several addresses |
| `removeFromWhitelist(address)` | Owner | Removes an address |
| `isWhitelisted(address)` | Anyone | Says if an address is allowed |
| `issueCertificate()` | Whitelisted address | Gives the caller one certificate |
| `tokenURI(uint256)` | Anyone | Returns the description link |

Each claim emits `CertificateIssued(certId, student, courseName)`. The third value is always the text "Congratulations", not a course name.

## Test

You need Node.js 20 or later. The first run downloads the Solidity compiler.

```bash
cd contracts
npm ci
npm test
```

## Deploy

This starts a local test network and deploys to it:

```bash
npx hardhat node
# in another terminal
npx hardhat ignition deploy ignition/modules/Certificate.js --network localhost
```

`hardhat.config.js` has no public network. To use one, add its address and read the deployer's key from an environment variable. Never put a key in a file that Git tracks.

## Earlier deployment

The hackathon version was recorded as deployed on EduChain at `0xEc38bc9Be954b1b95501167A443b5cc81E6e3975`. The notes do not say if that was the main or the test network. In December 2026 the network addresses we tried did not answer, so this could not be checked.

## Limits

- One certificate for each address in total, not one for each course.
- The certificate does not name the course.
- It can be sent to another address, so holding it does not prove who earned it.
- The owner cannot be changed after deployment.
- There has been no independent security review.

## License

The contract file is marked MIT.
