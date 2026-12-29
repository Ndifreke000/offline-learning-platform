import { Lightbulb } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ContractInteraction } from "@/components/smart-contract/contract-interaction"

export default function PlaygroundPage() {
  return (
    <div className="container py-8">
      <h1 className="text-3xl font-bold mb-2">Smart Contract Playground</h1>
      <p className="text-muted-foreground mb-8">
        A simulation of this project's certificate contract. It runs in your browser and touches no blockchain.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <ContractInteraction />
        </div>
        <Card className="self-start">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lightbulb className="h-5 w-5" />
              Learning Tips
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm">
            <p>
              <strong>A smart contract</strong> is a program stored on a blockchain. It runs when someone calls it.
            </p>
            <p>
              <strong>Transactions</strong> change what the contract remembers and cost a gas fee. Reading is free.
            </p>
            <p>
              <strong>A revert</strong> means that a check failed. Every change made in that call is undone.
            </p>
            <p>
              <strong>msg.sender</strong> is the address that made the call. The contract uses it to decide what is
              allowed.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
