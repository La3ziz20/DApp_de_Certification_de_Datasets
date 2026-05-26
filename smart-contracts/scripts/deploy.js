import hre from "hardhat";
import fs from "fs";
import path from "path";
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function main() {
  console.log("Deploying DatasetCertification...");
  
  const DatasetCertification = await hre.ethers.getContractFactory("DatasetCertification");
  const contract = await DatasetCertification.deploy();

  await contract.waitForDeployment();

  const address = await contract.getAddress();
  console.log(`DatasetCertification deployed to: ${address}`);
  
  // Write the address to the frontend
  const constantsPath = path.join(__dirname, "../../frontend/src/constants.js");
  const content = `export const CONTRACT_ADDRESS = "${address}";\n`;
  
  try {
    if (fs.existsSync(path.dirname(constantsPath))) {
      fs.writeFileSync(constantsPath, content);
      console.log(`Contract address saved to ${constantsPath}`);
    } else {
      fs.mkdirSync(path.dirname(constantsPath), { recursive: true });
      fs.writeFileSync(constantsPath, content);
      console.log(`Contract address saved to ${constantsPath}`);
    }
  } catch (err) {
    console.error("Could not write contract address to frontend", err);
  }

  // Copy ABI to frontend
  const frontendArtifactPath = path.join(__dirname, "../../frontend/src/artifacts/DatasetCertification.json");
  const contractArtifactPath = path.join(__dirname, "../artifacts/contracts/DatasetCertification.sol/DatasetCertification.json");
  
  try {
    if (!fs.existsSync(path.dirname(frontendArtifactPath))) {
      fs.mkdirSync(path.dirname(frontendArtifactPath), { recursive: true });
    }
    fs.copyFileSync(contractArtifactPath, frontendArtifactPath);
    console.log(`ABI copied to ${frontendArtifactPath}`);
  } catch (err) {
    console.error("Could not copy ABI to frontend", err);
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
