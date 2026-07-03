import dotenv from "dotenv";
import { AppDataSource } from "./data-source";
import { Constelacao } from "../../modules/constelacoes/typeorm/entities/Constelacao";
import { Estrela } from "../../modules/estrelas/typeorm/entities/Estrela";

dotenv.config();

const seed = async (): Promise<void> => {
  await AppDataSource.initialize();

  const constelacaoRepository = AppDataSource.getRepository(Constelacao);
  const estrelaRepository = AppDataSource.getRepository(Estrela);

  const totalConstelacoes = await constelacaoRepository.count();

  if (totalConstelacoes > 0) {
    console.log("Seed ignorado: já existem constelações cadastradas.");
    await AppDataSource.destroy();
    return;
  }

  const orion = constelacaoRepository.create({
    nome: "Órion",
    abreviacao: "Ori",
    hemisferio: "Equatorial",
    area: 594.1,
    significado: "Representa o caçador Órion da mitologia grega.",
    visivelNoBrasil: true,
    melhorEpocaVisibilidade: "Verão"
  });

  const cruzeiroDoSul = constelacaoRepository.create({
    nome: "Cruzeiro do Sul",
    abreviacao: "Cru",
    hemisferio: "Sul",
    area: 68.4,
    significado: "Constelação marcante do céu do hemisfério sul.",
    visivelNoBrasil: true,
    melhorEpocaVisibilidade: "Outono"
  });

  const escorpiao = constelacaoRepository.create({
    nome: "Escorpião",
    abreviacao: "Sco",
    hemisferio: "Sul",
    area: 496.8,
    significado: "Constelação associada ao escorpião da mitologia grega.",
    visivelNoBrasil: true,
    melhorEpocaVisibilidade: "Inverno"
  });

  const constelacoesSalvas = await constelacaoRepository.save([orion, cruzeiroDoSul, escorpiao]);

  const estrelas = estrelaRepository.create([
    {
      nome: "Betelgeuse",
      cor: "Vermelha",
      magnitudeAparente: 0.42,
      distanciaAnosLuz: 548,
      tipoEspectral: "M1-2",
      brilhoRelativo: 126000,
      constelacao_id: constelacoesSalvas[0].id
    },
    {
      nome: "Rigel",
      cor: "Azul-branca",
      magnitudeAparente: 0.13,
      distanciaAnosLuz: 860,
      tipoEspectral: "B8Ia",
      brilhoRelativo: 120000,
      constelacao_id: constelacoesSalvas[0].id
    },
    {
      nome: "Acrux",
      cor: "Azul-branca",
      magnitudeAparente: 0.76,
      distanciaAnosLuz: 321,
      tipoEspectral: "B0.5IV",
      brilhoRelativo: 25000,
      constelacao_id: constelacoesSalvas[1].id
    },
    {
      nome: "Antares",
      cor: "Vermelha",
      magnitudeAparente: 1.06,
      distanciaAnosLuz: 550,
      tipoEspectral: "M1.5Iab",
      brilhoRelativo: 10000,
      constelacao_id: constelacoesSalvas[2].id
    }
  ]);

  await estrelaRepository.save(estrelas);

  console.log("Seed executado com sucesso.");
  await AppDataSource.destroy();
};

seed().catch(async (error) => {
  console.error("Erro ao executar seed:", error);

  if (AppDataSource.isInitialized) {
    await AppDataSource.destroy();
  }

  process.exit(1);
});
