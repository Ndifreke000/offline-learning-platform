const { buildModule } = require("@nomicfoundation/hardhat-ignition/modules");

// The first account of the network becomes the owner unless initialOwner is given.
module.exports = buildModule("CertificateModule", (m) => {
  const initialOwner = m.getParameter("initialOwner", m.getAccount(0));
  const certificate = m.contract("BlockLearnCertificate", [initialOwner]);
  return { certificate };
});
