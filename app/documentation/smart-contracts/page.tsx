import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const functions = [
  ["addToWhitelist(address)", "Owner", "Allows one address to claim"],
  ["addToWhitelist(address[])", "Owner", "Allows several addresses to claim"],
  ["removeFromWhitelist(address)", "Owner", "Stops an address from claiming"],
  ["isWhitelisted(address)", "Anyone", "Says if an address is on the whitelist"],
  ["issueCertificate()", "Whitelisted address", "Gives the caller one certificate, once"],
  ["tokenURI(uint256)", "Anyone", "Returns the link to the certificate's description"],
]

export default function SmartContractsGuidePage() {
  return (
    <div className="container max-w-4xl py-10 space-y-6">
      <div>
        <h1 className="text-4xl font-bold mb-2">The Certificate Contract</h1>
        <p className="text-muted-foreground text-lg">
          BlockLearnCertificate is a Solidity contract for certificates as ERC-721 tokens. The code and its tests are in
          the contracts folder. This website does not call it.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Functions</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="border-b">
                <th className="py-2 pr-4">Function</th>
                <th className="py-2 pr-4">Who can call it</th>
                <th className="py-2">What it does</th>
              </tr>
            </thead>
            <tbody>
              {functions.map(([name, who, what]) => (
                <tr key={name} className="border-b last:border-0">
                  <td className="py-2 pr-4">
                    <code>{name}</code>
                  </td>
                  <td className="py-2 pr-4">{who}</td>
                  <td className="py-2">{what}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Limits</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-disc pl-5 space-y-2">
            <li>An address can claim one certificate in total, not one for each course.</li>
            <li>The certificate does not say which course was finished.</li>
            <li>It can be sent to someone else, so holding it does not prove who earned it.</li>
            <li>The owner cannot pass the role to another address.</li>
            <li>The contract has tests but no independent security review.</li>
          </ul>
        </CardContent>
      </Card>

      <p>
        <Link href="/playground" className="text-primary hover:underline">
          Try the rules in the playground
        </Link>
      </p>
    </div>
  )
}
