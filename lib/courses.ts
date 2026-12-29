// Course content. It is plain data so that a course page is complete without a network call.
// Lesson bodies use blank lines between paragraphs and "- " for list items.

export type Lesson = { id: string; title: string; body: string }

export type QuizQuestion = {
  question: string
  options: string[]
  correctAnswer: number
  explanation: string
}

export type Course = {
  id: string
  title: string
  description: string
  difficulty: "Beginner" | "Intermediate" | "Advanced"
  category: "fundamentals" | "cryptocurrency" | "applications" | "finance" | "development"
  emoji: string
  outcomes: string[]
  concepts: string[]
  lessons: Lesson[]
  quiz: QuizQuestion[]
}

export const courses: Course[] = [
  {
    id: "1",
    title: "Blockchain Fundamentals",
    description: "Learn the core concepts of blockchain technology and how it works",
    difficulty: "Beginner",
    category: "fundamentals",
    emoji: "🔗",
    outcomes: [
      "Explain what a block and a chain are",
      "Say why old records are hard to change",
      "Compare proof of work with proof of stake",
      "Decide when an ordinary database is the better choice",
    ],
    concepts: ["Blockchain", "Hash", "Node", "Consensus"],
    lessons: [
      {
        id: "1",
        title: "What is a blockchain?",
        body: `A blockchain is a shared record book. Many computers keep a copy of the same book, and they follow the same rules for adding a new page.

Think of a savings group (adashi) where one person keeps the only notebook. Everyone must trust that person not to lose it or change a line. Now imagine that every member has a copy, and a new line counts only when the group agrees on it. Changing one copy in secret does not help, because the other copies do not match.

A blockchain works in this way, with computers instead of notebooks. It is useful when people need a common record but do not want one person or company to control it.

A blockchain does not make people honest, and it cannot tell whether information was true when someone typed it in. It only makes later changes easy to notice.`,
      },
      {
        id: "2",
        title: "Blocks, hashes and the chain",
        body: `Records are collected into groups called blocks. Each block holds:

- a list of transactions
- the time it was made
- the hash of the block before it

A hash is a short code calculated from data. The same data always gives the same hash. If you change even one letter, you get a completely different hash. You cannot work backwards from the hash to the data.

Because each block contains the hash of the previous one, the blocks form a chain. If someone changes an old transaction, the hash of that block changes. The next block then points to a hash that no longer exists, and so does every block after it.

The person would have to rebuild all the later blocks and convince the rest of the network to accept them. On a large network that is very expensive, so old records are treated as final.`,
      },
      {
        id: "3",
        title: "Nodes and consensus",
        body: `A computer that keeps a copy of the chain and checks new blocks is called a node. Nodes can be anywhere in the world, and they do not know or trust each other. They need a rule for agreeing on the next block. This rule is called a consensus mechanism.

Two common ones are:

- Proof of work: computers race to solve a puzzle that takes a lot of electricity. The winner adds the next block. Bitcoin uses this.
- Proof of stake: people lock up some of their own coins to earn the right to add blocks. If they cheat, they can lose those coins. Ethereum has used this since September 2022.

Both make cheating cost more than it brings in. Proof of stake uses far less electricity.

An attack is still possible if one group controls most of the computing power or most of the locked coins. Small networks are at greater risk than large ones.`,
      },
      {
        id: "4",
        title: "Public, private, or no blockchain at all",
        body: `On a public blockchain anyone can read the records, send a transaction or run a node. Bitcoin and Ethereum are public. On a private or permissioned blockchain, an organisation decides who may take part.

Many problems do not need either. Ask these questions first:

- Do several groups need to write to the same record?
- Do they lack one party that they all trust?
- Is it important that nobody can quietly change the history?
- Is it acceptable that records cannot be deleted?

If most answers are no, an ordinary database is faster, cheaper and easier to repair. A school that keeps its own marks does not need a blockchain. Several schools and employers that want to check each other's certificates might have a reason to consider one.

Never put private details such as names, phone numbers or health records directly on a public chain. They can stay there for good.`,
      },
    ],
    quiz: [
      {
        question: "What best describes a blockchain?",
        options: [
          "A type of cryptocurrency",
          "A shared record that many computers keep and check",
          "A programming language",
          "A cloud storage service",
        ],
        correctAnswer: 1,
        explanation: "Cryptocurrencies are one use of a blockchain. The blockchain itself is the shared record.",
      },
      {
        question: "What happens to a hash if you change one letter of the data?",
        options: ["Nothing", "Only one letter of the hash changes", "It becomes a completely different hash", "It gets longer"],
        correctAnswer: 2,
        explanation: "A small change in the data gives a very different hash of the same length. That makes changes easy to notice.",
      },
      {
        question: "Why is an old block hard to change?",
        options: [
          "Blocks are kept in a locked building",
          "Every later block depends on its hash",
          "Only the government can edit it",
          "Old blocks are deleted",
        ],
        correctAnswer: 1,
        explanation: "Changing one block breaks the link to every block after it, and other nodes will reject the changed copy.",
      },
      {
        question: "What do people lock up in proof of stake?",
        options: ["Their phones", "Their own coins", "Their identity card", "Electricity"],
        correctAnswer: 1,
        explanation: "They lock up coins and can lose them if they cheat.",
      },
      {
        question: "One school keeps marks for its own pupils. What does it most likely need?",
        options: ["A public blockchain", "A new cryptocurrency", "An ordinary database", "Proof of work"],
        correctAnswer: 2,
        explanation: "One trusted party writes the record, so a database is simpler, cheaper and easier to correct.",
      },
    ],
  },
  {
    id: "2",
    title: "Cryptocurrency Basics",
    description: "Understand digital currencies, wallets and the risks before you use them",
    difficulty: "Beginner",
    category: "cryptocurrency",
    emoji: "💰",
    outcomes: [
      "Tell coins, stablecoins and central bank money apart",
      "Explain what a wallet really holds",
      "Recognise common scams",
      "Know where to check the current rules in Nigeria",
    ],
    concepts: ["Cryptocurrency", "Stablecoin", "Private key", "Recovery phrase"],
    lessons: [
      {
        id: "1",
        title: "What is a cryptocurrency?",
        body: `A cryptocurrency is a digital token whose ownership is recorded on a blockchain. Bitcoin was the first. It started in January 2009. No bank or company keeps the list of who owns what. The network does.

There are different kinds:

- Coins such as Bitcoin and Ether have prices that move up and down, sometimes by a lot in one day.
- Stablecoins such as USDT and USDC try to stay close to the value of one US dollar. They depend on the company behind them holding enough reserves.
- Central bank digital currencies are issued by a central bank. The eNaira, which began in October 2021, is Nigeria's. It is digital naira, not a cryptocurrency in the usual sense.

A token has a price only because people are willing to buy it. Some tokens lose all their value. Never put in money that you need for food, rent, school fees or medicine.`,
      },
      {
        id: "2",
        title: "Wallets and keys",
        body: `A wallet does not hold coins. The coins are entries on the blockchain. A wallet holds the keys that let you move them.

- The public address is like an account number. You can share it to receive payments.
- The private key is what approves a payment. Anyone who has it can take everything.
- The recovery phrase is a list of 12 or 24 words that can rebuild your keys on a new phone.

Write the recovery phrase on paper and keep it somewhere safe. Do not take a photo of it, send it on WhatsApp or save it in your email.

With a custodial wallet, a company keeps the keys for you. It is easier to use, but you depend on that company. With a self-custody wallet you keep the keys yourself. Nobody can freeze your wallet, and nobody can help you if you lose the phrase.`,
      },
      {
        id: "3",
        title: "Sending, fees and mistakes",
        body: `To send a payment, your wallet signs a message with your private key and passes it to the network. Nodes check the signature and your balance, and the payment is added to a block. You pay a fee for this. Fees rise when the network is busy.

Before you send:

- Compare the first and last characters of the address with the ones you were given.
- Check that both sides use the same network. The same token can exist on several networks.
- Send a small amount first and wait for the other person to confirm.

A confirmed payment cannot be reversed. There is no bank to call. If you send money to the wrong address, only the owner of that address can return it.

Payments are not secret either. On most public chains, anyone can see every payment an address has made. If someone links the address to you, they can see its history.`,
      },
      {
        id: "4",
        title: "Scams and the rules in Nigeria",
        body: `Most people who lose money do not lose it to clever hackers. They are talked into giving it away. Watch for these signs:

- a promise of fixed or guaranteed profit
- pressure to act today
- payment for bringing in new members
- a stranger or "support agent" who asks for your recovery phrase
- a request to pay a fee before you can withdraw your own money

Anyone who asks for your recovery phrase is trying to steal from you. There is no exception.

The rules have changed several times. In February 2021 the Central Bank of Nigeria told banks to close accounts used for cryptocurrency. In December 2023 it issued guidelines that let banks serve licensed providers. The Investments and Securities Act 2025 brought digital assets under the Securities and Exchange Commission.

Rules may have changed again since this lesson was written. Check the websites of the CBN and the SEC before you act. This lesson is general education and not financial advice.`,
      },
    ],
    quiz: [
      {
        question: "What does a wallet hold?",
        options: ["The coins themselves", "The keys that let you move coins", "Your bank balance", "A copy of your identity card"],
        correctAnswer: 1,
        explanation: "Coins are entries on the blockchain. The wallet holds the keys that control them.",
      },
      {
        question: "Which of these is safe to share?",
        options: ["Private key", "Recovery phrase", "Public address", "Wallet password"],
        correctAnswer: 2,
        explanation: "You share a public address to receive money, although others can then see its payments.",
      },
      {
        question: "What does a stablecoin try to do?",
        options: ["Double in value every year", "Stay close to a value such as one US dollar", "Replace the eNaira", "Hide payments"],
        correctAnswer: 1,
        explanation: "It aims for a steady price, but it depends on the reserves behind it.",
      },
      {
        question: "You sent coins to the wrong address and the payment is confirmed. What now?",
        options: [
          "The network reverses it in 24 hours",
          "Your bank refunds you",
          "Only the owner of that address can return them",
          "You press undo in the wallet",
        ],
        correctAnswer: 2,
        explanation: "Confirmed payments cannot be reversed. Check the address and send a small test first.",
      },
      {
        question: "A support agent asks for your recovery phrase to fix a problem. What should you do?",
        options: ["Send it quickly", "Send half of it", "Refuse, because it is a scam", "Send a photo instead"],
        correctAnswer: 2,
        explanation: "No honest service needs your recovery phrase.",
      },
    ],
  },
  {
    id: "3",
    title: "Blockchain for Agriculture",
    description: "See where a shared record could help a farm supply chain, and where it could not",
    difficulty: "Intermediate",
    category: "applications",
    emoji: "🌾",
    outcomes: [
      "Map the steps from farm to buyer",
      "Design a simple record for a batch of produce",
      "Explain why data entry is the weak point",
      "Plan for poor connections and low-cost phones",
    ],
    concepts: ["Traceability", "Supply chain", "Oracle", "QR code"],
    lessons: [
      {
        id: "1",
        title: "From farm to buyer",
        body: `A bag of sesame may pass from a farmer to a village agent, a market trader, a warehouse, a transporter and an exporter. Each one writes in a different notebook, or writes nothing.

This causes ordinary problems:

- A buyer cannot tell where a bag came from.
- A farmer cannot prove how much was delivered, or its grade.
- When a batch is found to be contaminated, nobody knows which other bags came from the same place.
- Each person has a different version of the price and the date.

Traceability means being able to follow a product through each step. Paper can do this if everyone uses the same form. A shared database can do it if everyone trusts whoever runs it. A blockchain is a third choice, for when the parties do not agree on who should run the record.`,
      },
      {
        id: "2",
        title: "Recording a batch",
        body: `Start small. Follow one batch, not every bag, and record only what someone will use.

A useful record for a batch could be:

- a batch number, printed as a QR code on the sack
- the crop, the weight and the harvest week
- the grade and who checked it
- each handover: from, to, date and weight

Every handover should be approved by both sides. If the sender says 500 kg and the receiver confirms 480 kg, the difference is visible on the day it happened and not months later.

Keep photos and documents outside the chain and store only their hash on it. The hash proves that the file has not been changed, while the file itself stays small, private and cheap to keep.

Do not record a farmer's name or phone number on a public chain. Use a code, and let the cooperative keep the list that links codes to people.`,
      },
      {
        id: "3",
        title: "The weak point is the first entry",
        body: `A blockchain protects a record after it is written. It cannot check whether it was true. If somebody types 500 kg for a bag that weighs 400 kg, the chain will keep the wrong number safely for years.

This is called the oracle problem: the chain needs someone or something to tell it about the real world.

Ways to reduce the risk include:

- both sides confirm each handover
- a scale sends its reading straight to the system
- someone makes surprise checks
- people whose records are often wrong lose the right to add them

Notice that none of these is a blockchain feature. They are working habits. A project that has good habits and a simple spreadsheet will do better than a project that has a blockchain and nobody checking the scale.`,
      },
      {
        id: "4",
        title: "Planning a small pilot",
        body: `Before building anything, spend a week with the people who would use it. Then plan a pilot that you can finish in one season.

A sensible plan answers these questions:

- Who gains? If only the exporter gains, farmers will stop filling in the record.
- Who pays for data, phones and fees after the pilot ends?
- What happens with no network? Records should be saved on the phone and sent later.
- Can someone who does not read English use it? Consider voice, pictures or a trained agent.
- How will you know that it worked? Choose one or two measures, such as days until payment or the number of weight disputes.

Measure the same things before you start, or you will have nothing to compare with.

Finally, compare the result with a simpler tool. If a shared spreadsheet or an SMS service would do the same job, use that.`,
      },
    ],
    quiz: [
      {
        question: "What does traceability mean?",
        options: ["Raising the price", "Following a product through each step", "Selling online", "Weighing bags twice"],
        correctAnswer: 1,
        explanation: "It lets you see where a product came from and who handled it.",
      },
      {
        question: "Why should both sides approve a handover?",
        options: [
          "To make it slower",
          "So a difference in weight shows on the day it happens",
          "Because the law requires a blockchain",
          "To hide the weight",
        ],
        correctAnswer: 1,
        explanation: "Two confirmations make a disagreement visible at once.",
      },
      {
        question: "What is the oracle problem?",
        options: [
          "The chain cannot know if real-world information is true",
          "The chain runs out of space",
          "Farmers do not have QR codes",
          "Fees are too low",
        ],
        correctAnswer: 0,
        explanation: "A blockchain can protect data, but it relies on people or devices to enter it correctly.",
      },
      {
        question: "What should go on a public chain for a delivery document?",
        options: ["The whole scanned document", "The farmer's phone number", "The hash of the document", "The buyer's password"],
        correctAnswer: 2,
        explanation: "The hash proves that the document has not changed without revealing what it says.",
      },
      {
        question: "What should you do before the pilot starts?",
        options: ["Buy coins", "Measure the current situation", "Delete the old records", "Sign up every farmer in the state"],
        correctAnswer: 1,
        explanation: "Without a starting measurement you cannot show that anything improved.",
      },
    ],
  },
  {
    id: "4",
    title: "Digital Identity Solutions",
    description: "How digital credentials work and how to protect the people who hold them",
    difficulty: "Intermediate",
    category: "applications",
    emoji: "🪪",
    outcomes: [
      "Tell identity, identification and credentials apart",
      "Explain how a signature proves who issued a document",
      "Share less data by design",
      "List the risks to people with few documents",
    ],
    concepts: ["Digital identity", "Digital signature", "Credential", "Selective disclosure"],
    lessons: [
      {
        id: "1",
        title: "What an identity is made of",
        body: `Your identity is who you are. An identification number, such as a NIN, is one organisation's reference for you. A credential is a statement about you that someone else makes: a school says you graduated, a clinic says you were vaccinated.

Without accepted documents it is hard to open an account, register a SIM or sit an exam. People who move often, who live far from an office or whose records were lost are affected most.

A digital credential can help because it is easy to carry and copy, and it can be checked from far away. It does not remove the first step, though. Somebody still has to meet the person or check the evidence, and then issue the credential. Technology makes checking cheaper. It does not make a first registration appear.`,
      },
      {
        id: "2",
        title: "How a digital credential is checked",
        body: `A digital credential involves three parties:

- the issuer, such as a school
- the holder, who keeps it on a phone or on paper as a QR code
- the verifier, such as an employer

The issuer has a pair of keys. It signs the credential with its private key. Anyone can check the signature with the matching public key. If one letter of the credential is changed, the check fails.

The verifier does not need to phone the school. It needs only the school's real public key. That is the part where a blockchain can be used: as a public list of which key belongs to which issuer and which credentials have been withdrawn.

A normal website run by a trusted body can hold this list too. The signature does most of the work, not the blockchain.`,
      },
      {
        id: "3",
        title: "Sharing less",
        body: `A paper identity card shows everything at once. Someone who only needs to know that you are over 18 also sees your full name, birthday and address.

Digital credentials can do better:

- Selective disclosure lets you share one field and hide the others.
- A zero-knowledge proof lets you prove a statement, such as "I am over 18", without showing your date of birth.

Both need careful design. These rules help in any system:

- Ask only for what you need.
- Keep it only for as long as you need it.
- Do not write personal data on a public blockchain. Even a hash of a phone number can be guessed by trying every number.
- Do not use one number for everything, because it lets separate records be joined.

Nigeria has a data protection law, the Nigeria Data Protection Act 2023. Read it, or ask someone who knows it, before you collect personal data.`,
      },
      {
        id: "4",
        title: "Who could be harmed?",
        body: `An identity system can shut people out as easily as it lets them in. Before building one, ask what happens when things go wrong.

- The phone is lost, or shared by the whole family.
- Fingerprints are worn from farm work and the scanner refuses them.
- The name is spelled in two different ways.
- The network is down on the day of an exam or a food distribution.
- Someone is pressured to hand over a phone or a password.

Every system needs another way in: a person who can check, a paper copy, and a way to correct a mistake quickly. Losing a key must not mean losing your schooling record.

Ask people in the community to test it early, including older people, women who share a phone and people with disabilities. Their problems are not special cases. They are the test of whether the design works.`,
      },
    ],
    quiz: [
      {
        question: "What is a credential?",
        options: ["A statement about you made by someone else", "Your secret password", "A type of coin", "A phone number"],
        correctAnswer: 0,
        explanation: "For example, a school states that you graduated.",
      },
      {
        question: "What does the issuer use to sign a credential?",
        options: ["Its public key", "Its private key", "The holder's phone", "The verifier's email"],
        correctAnswer: 1,
        explanation: "It signs with the private key, and anyone can check with the public key.",
      },
      {
        question: "What is selective disclosure?",
        options: ["Publishing everything", "Sharing one field and hiding the others", "Deleting the credential", "Sharing your key"],
        correctAnswer: 1,
        explanation: "The verifier sees only what it needs.",
      },
      {
        question: "Why is a hash of a phone number not private?",
        options: [
          "Hashes are always public property",
          "Someone can hash every possible number and compare",
          "Hashes contain the owner's name",
          "Phones print the hash",
        ],
        correctAnswer: 1,
        explanation: "There are few enough phone numbers to try them all.",
      },
      {
        question: "The scanner refuses a farmer's worn fingerprint. What should the system have?",
        options: ["Nothing, the farmer must leave", "Another way to check the person", "A second blockchain", "A higher fee"],
        correctAnswer: 1,
        explanation: "A fair system always has another way in and a way to correct mistakes.",
      },
    ],
  },
  {
    id: "5",
    title: "Financial Inclusion with Blockchain",
    description: "What keeps people out of finance, and which parts of that a blockchain can change",
    difficulty: "Intermediate",
    category: "finance",
    emoji: "💳",
    outcomes: [
      "Name the main barriers to using financial services",
      "Compare sending money by different routes",
      "Explain how a shared savings record could work",
      "Weigh the benefits against the risks for users",
    ],
    concepts: ["Financial inclusion", "Remittance", "Agent banking", "Volatility"],
    lessons: [
      {
        id: "1",
        title: "Why people are left out",
        body: `Financial inclusion means that people can use services such as payments, savings, credit and insurance that are safe, affordable and suited to their lives.

People are left out for several reasons:

- the nearest branch or agent is far away
- they lack an accepted identity document
- fees are high compared with the amounts they use
- income is irregular
- they have lost money before, or do not trust the bank
- the service is offered only in a language they do not read
- a product conflicts with their beliefs, for example because it charges interest

Look at that list again and ask which items a blockchain changes. It may affect fees and some kinds of trust. It does nothing about distance, language or irregular income. A good project begins with the barrier and not with the technology.`,
      },
      {
        id: "2",
        title: "Sending money",
        body: `When someone abroad sends money home, it can pass through several companies, and each one may take a fee or a share of the exchange rate. This is called a remittance.

A stablecoin can travel directly from one wallet to another in minutes, at any hour. That part is often cheap. The full cost has three parts:

- buying the coin with local money
- the network fee
- turning the coin back into naira, or cash

The first and last parts can cost more than the middle one. The person who receives it also needs a phone, data and someone who will exchange it at a fair rate.

To compare honestly, start with the same amount and ask one question: how much cash is in the receiver's hand at the end, and how long did it take? Ignore adverts that mention only the network fee.`,
      },
      {
        id: "3",
        title: "Savings groups and shared records",
        body: `Rotating savings groups, called adashi or esusu, are one of the oldest financial tools in Nigeria. Members pay in a fixed amount, and each takes a turn to receive the total. The group works because people know each other.

The record can still cause arguments: who has paid, and whose turn is next? A shared record that every member can read answers this, whether it is a wall chart, a group chat or a blockchain.

A program on a blockchain, called a smart contract, could also hold the money and pay out in order. That removes the risk that the treasurer disappears. It adds new ones:

- a bug in the program can lock or lose the money
- the program cannot be kind to a member who is ill this month
- a lost key means a lost share

For many groups, a clear shared record is worth more than automatic payment.`,
      },
      {
        id: "4",
        title: "Risks for the people you want to help",
        body: `People with little money have little room for mistakes. A loss that annoys one person can keep another person's child out of school.

Before you recommend a service, check:

- Volatility: can the value fall before the money is spent?
- Recovery: what happens when the phone is stolen?
- Fraud: whom can the user call, and will that person answer in their language?
- Rules: is the provider licensed for what it offers in Nigeria today?
- Exit: can the user turn the balance into cash nearby, on any day?

Test with small amounts and with your own money first. Explain the risks as clearly as the benefits, and accept "no" as a good answer.

Success is not the number of wallets opened. It is whether people kept using the service, paid less and were not harmed.`,
      },
    ],
    quiz: [
      {
        question: "Which barrier could a blockchain most directly affect?",
        options: ["Distance to an agent", "The language of the service", "Some transfer fees", "Irregular income"],
        correctAnswer: 2,
        explanation: "It can cut some fees. Distance, language and income need other solutions.",
      },
      {
        question: "What is the fairest way to compare two ways of sending money?",
        options: [
          "The network fee only",
          "Cash received at the end, and the time taken",
          "The number of followers",
          "The colour of the app",
        ],
        correctAnswer: 1,
        explanation: "Buying and selling the coin also cost money, so compare the final amount.",
      },
      {
        question: "Why do adashi groups work?",
        options: ["The government insures them", "Members know and trust each other", "They use proof of work", "They pay interest"],
        correctAnswer: 1,
        explanation: "Personal trust holds the group together. A record helps to avoid arguments.",
      },
      {
        question: "What new risk does a smart contract add to a savings group?",
        options: ["Members can read the record", "A bug can lock the money", "Payments follow the order", "The treasurer cannot run away"],
        correctAnswer: 1,
        explanation: "Code can be wrong, and mistakes on a blockchain are hard to undo.",
      },
      {
        question: "Which is the best sign of success?",
        options: ["Wallets opened", "App downloads", "People keep using it, pay less and are not harmed", "A higher token price"],
        correctAnswer: 2,
        explanation: "Counting sign-ups says little about whether people are better off.",
      },
    ],
  },
  {
    id: "6",
    title: "Smart Contracts Explained",
    description: "Read a real certificate contract and learn how contracts work and fail",
    difficulty: "Advanced",
    category: "development",
    emoji: "📝",
    outcomes: [
      "Explain what a smart contract can and cannot do",
      "Read the main parts of a Solidity contract",
      "Follow the rules of the certificate contract in this project",
      "Name three common security mistakes",
    ],
    concepts: ["Smart contract", "Gas", "Whitelist", "Reentrancy"],
    lessons: [
      {
        id: "1",
        title: "What a smart contract is",
        body: `A smart contract is a program stored on a blockchain. Every node runs it and gets the same result. It is not necessarily a legal contract, and it is not smart. It does exactly what the code says, including the mistakes.

A contract has:

- storage, which it remembers between calls
- functions, which people and other contracts can call
- events, which are notes that outside programs can read

Reading from a contract is free. Changing its storage needs a transaction and costs a fee called gas. The more work the function does, the more gas it uses.

A contract cannot start by itself. Someone must call it. It also cannot open a website or read a thermometer. It knows only what is on the chain or what a caller tells it.

After a contract is deployed, its code normally cannot be changed. That is why testing matters so much.`,
      },
      {
        id: "2",
        title: "Reading a Solidity contract",
        body: `Solidity is the most used language for contracts on Ethereum and similar networks. You can read a contract by looking for a few words:

- contract: the name and the start of the program
- mapping: a table, for example from an address to true or false
- constructor: code that runs once, when the contract is deployed
- external or public: functions that can be called from outside
- require: a check. If it fails, everything in the call is undone
- modifier: a check that can be reused on several functions
- emit: writes an event

Two values appear everywhere. msg.sender is the address that made the call. An address is a 20 byte value, written as 0x followed by 40 characters.

Try it with the file contracts/contracts/Certificate.sol in this project. Find the two mappings and the modifier before you read the next lesson.`,
      },
      {
        id: "3",
        title: "The certificate contract in this project",
        body: `The contract is called BlockLearnCertificate. It gives a certificate as an NFT, which is a token with its own number and one owner.

Its rules are short:

- The owner is chosen when the contract is deployed.
- Only the owner can add an address to the whitelist or remove it.
- An address on the whitelist can call issueCertificate once.
- The first certificate has number 1, the next has number 2, and so on.
- All certificates point to the same picture and description.

It also has limits. An address can claim only one certificate, not one for each course. The token does not say which course was finished. It can be sent to another person, so holding it does not prove who earned it. The owner cannot hand over the role.

Open the Playground page to try these rules in a simulation. It runs in your browser and does not touch a blockchain.`,
      },
      {
        id: "4",
        title: "Common mistakes",
        body: `Contracts often hold money, everyone can read their code, and they are hard to fix. Attackers look for the same mistakes again and again.

- Missing access control: a function that should be for the owner can be called by anyone.
- Reentrancy: the contract sends money before it updates its own records. The receiver calls back into the contract and is paid again. Update records first, then send.
- Trusting outside data: a price that can be pushed up for one moment lets someone borrow too much.
- Private is not secret: storage marked private can still be read by anyone who runs a node.

Good habits help: use well-tested libraries, write tests for the failures as well as the successes, keep the contract short, and ask someone else to review it.

Tests show that the cases you thought of work. They do not prove that a contract is safe.`,
      },
    ],
    quiz: [
      {
        question: "Which action costs gas?",
        options: ["Reading a value", "Changing the contract's storage", "Reading an event on a website", "Looking at the code"],
        correctAnswer: 1,
        explanation: "Changing storage needs a transaction, and nodes charge for the work.",
      },
      {
        question: "What happens when a require check fails?",
        options: ["A warning is shown and it continues", "The whole call is undone", "The contract is deleted", "The owner is changed"],
        correctAnswer: 1,
        explanation: "All changes made in that call are reversed.",
      },
      {
        question: "In BlockLearnCertificate, who can claim a certificate?",
        options: ["Anyone", "Only the owner", "A whitelisted address, once", "A whitelisted address, for each course"],
        correctAnswer: 2,
        explanation: "The contract checks the whitelist and remembers who has already claimed.",
      },
      {
        question: "How do you avoid a simple reentrancy bug?",
        options: ["Send money first", "Update your records before sending", "Hide the code", "Use a longer name"],
        correctAnswer: 1,
        explanation: "If the record is already updated, calling back does not pay twice.",
      },
      {
        question: "What does the word private do to a storage variable?",
        options: [
          "It encrypts it",
          "It stops other contracts reading it directly, but anyone can still look it up",
          "It deletes it after use",
          "It makes it free",
        ],
        correctAnswer: 1,
        explanation: "All storage on a public chain can be read. Never store secrets in a contract.",
      },
    ],
  },
  {
    id: "7",
    title: "Blockchain for Healthcare",
    description: "Medicine tracking and health records, with patient privacy first",
    difficulty: "Intermediate",
    category: "applications",
    emoji: "🏥",
    outcomes: [
      "Explain how medicine packs can be checked",
      "Say why patient records do not belong on a public chain",
      "Describe a consent log",
      "Judge a health technology proposal",
    ],
    concepts: ["Serial number", "Consent", "Audit trail", "Anonymity"],
    lessons: [
      {
        id: "1",
        title: "Tracking medicines",
        body: `Fake and badly made medicines harm people in many countries. One defence is to give every pack its own serial number and to record each step from the factory to the pharmacy.

At the counter, someone scans the pack. The system can say:

- this number exists and was sent to this area
- this number does not exist
- this number has already been sold, so one of the two packs is a copy

This works with any reliable database. A shared ledger is considered when factories, importers, regulators and pharmacies do not want one company to own the record.

A correct number does not prove that the contents are good. Somebody can refill a real box, and a real medicine can be spoiled by heat. Nigeria's regulator, NAFDAC, has long used scratch codes that a buyer can check by SMS. That shows that a simple phone can be enough.`,
      },
      {
        id: "2",
        title: "Patient records and privacy",
        body: `Health information is some of the most private information there is. If it leaks, a person can lose a job, a marriage or their safety. You cannot change your medical history the way you change a password.

This makes a public blockchain a bad place for it:

- records cannot be deleted
- everyone can copy them
- encryption that is strong today may be broken in the future

Removing the name is not enough. A village, an age and a rare illness can point to one person.

Records should stay in the clinic's own protected system. What might be shared is a small proof, such as the hash of a document, or a log of who opened a file. Even then, ask whether the clinic needs a blockchain, or whether it first needs working electricity, backups and staff accounts that are not shared.`,
      },
      {
        id: "3",
        title: "Consent and access logs",
        body: `Patients should know who has seen their record and why. An audit trail is a list that answers this: who opened which file, when, and for what reason.

The list is only useful if the people it watches cannot edit it. This is a better match for blockchain ideas, because each entry can contain the hash of the one before it. If someone removes a line, the chain no longer fits together.

You can do this without a public network. One hospital can keep a hash chain in its own database and send the latest hash to another hospital every day.

Consent needs care as well:

- ask in a language the patient understands
- say what will be shared, with whom and for how long
- make it as easy to say no as to say yes
- never delay treatment because someone refuses

Emergencies need a separate rule, and each use of that rule should be reviewed afterwards.`,
      },
      {
        id: "4",
        title: "Judging a proposal",
        body: `Someone offers your clinic a blockchain health system. Ask these questions before you agree:

- What problem do we have today, and how often does it happen?
- What happens when the power or the network is off for a day?
- Which data leaves the building, and where does it go?
- Who can read it, including the company that sells it?
- How do we correct a wrong entry?
- Who pays after the first year?
- Can we leave and take our data with us?

Ask to see it used in another clinic and talk to a nurse there, not only to the seller.

Then ask what the same money would do elsewhere: a solar battery, a fridge that keeps vaccines cold, or a second record clerk. A good idea can still be the wrong thing to buy first.

This course is about technology. It is not medical advice.`,
      },
    ],
    quiz: [
      {
        question: "The same serial number is sold twice. What does that suggest?",
        options: ["Both packs are fine", "At least one pack is a copy", "The scanner is new", "The medicine is stronger"],
        correctAnswer: 1,
        explanation: "Each number should be used once, so a repeat is a warning.",
      },
      {
        question: "Why should patient records stay off a public blockchain?",
        options: ["They are too short", "They could never be deleted", "Doctors cannot type", "They would be free"],
        correctAnswer: 1,
        explanation: "A leak would be permanent, and everyone could copy it.",
      },
      {
        question: "Is removing the name enough to make a record anonymous?",
        options: ["Yes, always", "No, other details can point to one person", "Yes, if the font is changed", "Only on Sundays"],
        correctAnswer: 1,
        explanation: "A place, an age and a rare illness can be enough to recognise someone.",
      },
      {
        question: "What is an audit trail?",
        options: ["A list of who opened which file and when", "A road to the clinic", "A price list", "A type of medicine"],
        correctAnswer: 0,
        explanation: "It is useful only if the people it watches cannot edit it.",
      },
      {
        question: "What should happen if a patient refuses to share data?",
        options: ["Delay the treatment", "Treat them as usual", "Share it anyway", "Charge them more"],
        correctAnswer: 1,
        explanation: "Consent is only real if saying no has no punishment.",
      },
    ],
  },
  {
    id: "8",
    title: "Introduction to Web3",
    description: "What people mean by Web3, how it is used today and how to stay safe",
    difficulty: "Beginner",
    category: "fundamentals",
    emoji: "🌐",
    outcomes: [
      "Describe Web3 without the slogans",
      "Explain what happens when you connect a wallet",
      "Check a request before you sign it",
      "Find a safe first step into the field",
    ],
    concepts: ["Web3", "Decentralized application", "Wallet signature", "Testnet"],
    lessons: [
      {
        id: "1",
        title: "What people mean by Web3",
        body: `The first websites were mostly pages to read. Later, sites such as Facebook and YouTube let everyone write and share, while the companies kept the accounts and the data. People often call these two stages Web1 and Web2.

Web3 is the name for an idea: that users could hold their own accounts, money and data, with blockchains keeping the shared record. An application built this way is called a decentralized application, or dApp.

The idea and the practice are different. Many dApps still depend on ordinary companies for their website, their servers and their connection to the blockchain. If those stop, most users cannot reach the application.

It is fair to be curious and careful at the same time. Ask what an application does better than an ordinary one, and who would lose if it closed tomorrow.`,
      },
      {
        id: "2",
        title: "Connecting a wallet",
        body: `Many dApps have no password. You connect a wallet instead. Three different things can then happen, and they carry different risks:

- Connecting shows the site your public address. It cannot move your money, but it can see your balance and history.
- Signing a message proves that you control the address. It costs nothing. Some signatures also give permission to move tokens, so read the text.
- Sending a transaction changes something on the blockchain. It costs a fee and cannot be undone.

Some transactions give a site an allowance to spend your tokens later. A dishonest site will ask for an unlimited amount. Refuse it, and remove old allowances that you no longer use.

The wallet button on this website is only a demonstration. It makes up an address in your browser and connects to nothing.`,
      },
      {
        id: "3",
        title: "Staying safe",
        body: `Before you connect or sign, stop and check:

- Did you type the address yourself, or follow a link from a message or an advert?
- Is the name spelled correctly? Copies often differ by one letter.
- Do you understand what the wallet is asking you to approve?
- Is someone hurrying you?

Use two wallets if you can. Keep savings in one that never connects to websites, and a small amount in another one for trying things.

A free token that appears in your wallet can be a trap. Its name may lead you to a harmful site. Leave it alone.

You do not have to buy anything to learn. Developers use test networks, called testnets, where the coins have no value. If someone wants to sell you testnet coins, or asks for real money so that you can "start learning", walk away.`,
      },
      {
        id: "4",
        title: "A first step for you",
        body: `You can work in this field without trading. Teams need people who write, teach, translate, design, test software and look after communities, as well as people who code.

Some first steps cost only time:

- Open a block explorer and follow one transaction from sender to receiver.
- Learn basic JavaScript, then Solidity, using free lessons.
- Learn SQL and study public blockchain data.
- Explain one idea to a friend in your own language, and note where they get lost.
- Read the code of a small contract, such as the one in this project.

Choose one and finish something small that you can show. A short piece of work that people can see is worth more than a long list of courses.

Be careful with jobs that ask you to pay first, to recruit others or to receive money for a stranger. Those are not jobs.`,
      },
    ],
    quiz: [
      {
        question: "What is the main idea behind Web3?",
        options: [
          "Faster phones",
          "Users holding their own accounts and assets",
          "Free internet for everyone",
          "Websites without pictures",
        ],
        correctAnswer: 1,
        explanation: "In practice, many applications still depend on ordinary companies.",
      },
      {
        question: "What does connecting a wallet show a website?",
        options: ["Your recovery phrase", "Your public address", "Your bank PIN", "Your contacts"],
        correctAnswer: 1,
        explanation: "It sees the address, and therefore its public balance and history.",
      },
      {
        question: "Which request deserves the most care?",
        options: [
          "Changing the site to dark mode",
          "An unlimited allowance to spend your tokens",
          "Reading an article",
          "Viewing a public address",
        ],
        correctAnswer: 1,
        explanation: "An unlimited allowance lets a site take those tokens later.",
      },
      {
        question: "What is a testnet?",
        options: ["A network for practice, with coins that have no value", "A fast bank", "A wallet brand", "A paid course"],
        correctAnswer: 0,
        explanation: "It lets people learn and test without real money.",
      },
      {
        question: "An unknown free token appears in your wallet. What is safest?",
        options: ["Visit the site in its name", "Send it to a friend", "Leave it alone", "Share your phrase to unlock it"],
        correctAnswer: 2,
        explanation: "Such tokens are often sent to lead people to harmful sites.",
      },
    ],
  },
]

export const totalLessons = courses.reduce((sum, course) => sum + course.lessons.length, 0)

export function getCourse(id: string): Course | undefined {
  return courses.find((course) => course.id === id)
}

/** Reading time at 150 words a minute, a slow pace for people reading in a second language. */
export function readingMinutes(course: Course): number {
  const words = course.lessons.reduce((sum, lesson) => sum + lesson.body.split(/\s+/).length, 0)
  return Math.max(1, Math.round(words / 150))
}
