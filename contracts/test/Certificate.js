const { loadFixture } = require("@nomicfoundation/hardhat-toolbox/network-helpers");
const { expect } = require("chai");
const CertificateModule = require("../ignition/modules/Certificate");

describe("BlockLearnCertificate", function () {
  async function deployFixture() {
    const [owner, student, other] = await ethers.getSigners();
    const certificate = await ethers.deployContract("BlockLearnCertificate", [owner.address]);
    // addToWhitelist has two forms, so ethers needs the full signature.
    const allow = certificate.getFunction("addToWhitelist(address)");
    const allowMany = certificate.getFunction("addToWhitelist(address[])");
    return { certificate, owner, student, other, allow, allowMany };
  }

  it("has the expected name, symbol and interfaces", async function () {
    const { certificate } = await loadFixture(deployFixture);
    expect(await certificate.name()).to.equal("BlockLearn Certificate");
    expect(await certificate.symbol()).to.equal("BLC");
    expect(await certificate.supportsInterface("0x80ac58cd")).to.equal(true); // ERC-721
    expect(await certificate.supportsInterface("0xffffffff")).to.equal(false);
  });

  it("lets the owner add and remove addresses", async function () {
    const { certificate, student, other, allow, allowMany } = await loadFixture(deployFixture);
    expect(await certificate.isWhitelisted(student.address)).to.equal(false);

    await allow(student.address);
    expect(await certificate.isWhitelisted(student.address)).to.equal(true);

    await certificate.removeFromWhitelist(student.address);
    expect(await certificate.isWhitelisted(student.address)).to.equal(false);

    await allowMany([student.address, other.address]);
    expect(await certificate.isWhitelisted(student.address)).to.equal(true);
    expect(await certificate.isWhitelisted(other.address)).to.equal(true);
  });

  it("stops anyone else from changing the whitelist", async function () {
    const { certificate, student } = await loadFixture(deployFixture);
    const asStudent = certificate.connect(student);
    await expect(asStudent.getFunction("addToWhitelist(address)")(student.address)).to.be.revertedWith(
      "unauthorized access"
    );
    await expect(asStudent.getFunction("addToWhitelist(address[])")([student.address])).to.be.revertedWith(
      "unauthorized access"
    );
    await expect(asStudent.removeFromWhitelist(student.address)).to.be.revertedWith("unauthorized access");
  });

  it("gives a whitelisted address its certificate and an event", async function () {
    const { certificate, student, allow } = await loadFixture(deployFixture);
    await allow(student.address);

    await expect(certificate.connect(student).issueCertificate())
      .to.emit(certificate, "CertificateIssued")
      .withArgs(1n, student.address, "Congratulations");

    expect(await certificate.ownerOf(1n)).to.equal(student.address);
    expect(await certificate.balanceOf(student.address)).to.equal(1n);
    expect(await certificate.tokenURI(1n)).to.match(/^https:\/\/gateway\.pinata\.cloud\/ipfs\//);
  });

  it("numbers certificates one after another", async function () {
    const { certificate, student, other, allowMany } = await loadFixture(deployFixture);
    await allowMany([student.address, other.address]);
    await certificate.connect(student).issueCertificate();
    await certificate.connect(other).issueCertificate();
    expect(await certificate.ownerOf(1n)).to.equal(student.address);
    expect(await certificate.ownerOf(2n)).to.equal(other.address);
  });

  it("refuses an address that is not on the whitelist, including the owner", async function () {
    const { certificate, student, allow } = await loadFixture(deployFixture);
    await expect(certificate.issueCertificate()).to.be.revertedWith("You are not whitelisted");

    await allow(student.address);
    await certificate.removeFromWhitelist(student.address);
    await expect(certificate.connect(student).issueCertificate()).to.be.revertedWith("You are not whitelisted");
  });

  it("refuses a second claim, even after the first certificate was sent away", async function () {
    const { certificate, student, other, allow } = await loadFixture(deployFixture);
    await allow(student.address);
    const asStudent = certificate.connect(student);
    await asStudent.issueCertificate();
    await asStudent.transferFrom(student.address, other.address, 1n);
    await expect(asStudent.issueCertificate()).to.be.revertedWith("You have already claimed");
  });

  it("has no description for a certificate that does not exist", async function () {
    const { certificate } = await loadFixture(deployFixture);
    await expect(certificate.tokenURI(1n)).to.be.revertedWithCustomError(certificate, "ERC721NonexistentToken");
  });

  it("deploys with the Ignition module and uses the given owner", async function () {
    const [, newOwner, student] = await ethers.getSigners();
    const { certificate } = await ignition.deploy(CertificateModule, {
      parameters: { CertificateModule: { initialOwner: newOwner.address } },
    });
    await certificate.connect(newOwner).getFunction("addToWhitelist(address)")(student.address);
    expect(await certificate.isWhitelisted(student.address)).to.equal(true);
  });
});
