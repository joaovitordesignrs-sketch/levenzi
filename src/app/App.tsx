import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { QuemSomos } from "./components/QuemSomos";
import { TratamentoCorpo } from "./components/TratamentoCorpo";
import { TratamentoMente } from "./components/TratamentoMente";
import { Depoimentos } from "./components/Depoimentos";
import { FAQ } from "./components/FAQ";
import { Contato } from "./components/Contato";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <QuemSomos />
        <TratamentoCorpo />
        <TratamentoMente />
        <Depoimentos />
        <FAQ />
        <Contato />
      </main>
      <Footer />
    </div>
  );
}