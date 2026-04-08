import Header from "@/components/Header";
import BalanceCard from "@/components/BalanceCard";

export default function Home() {
  return (
    <div>
      <Header />

      <div className="p-6">
        <BalanceCard />
      </div>
    </div>
  );
}