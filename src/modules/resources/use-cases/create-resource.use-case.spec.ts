import { InMemoryResourcesRepository } from "@test/repositories/in-memory-resources.repository";
import { CreateResourceUseCase } from "./create-resource.use-case";

let resourcesRepository: InMemoryResourcesRepository;
let sut: CreateResourceUseCase;

describe("Create Resource Use Case", () => {
  beforeEach(() => {
    resourcesRepository = new InMemoryResourcesRepository();
    sut = new CreateResourceUseCase(resourcesRepository);
  });

  it("should be able to create a new resource", async () => {
    const { resource } = await sut.execute({
      name: "Projetor Epson PowerLite X1",
      type: "EQUIPMENT",
      isActive: true,
    });

    expect(resource.name).toEqual("Projetor Epson PowerLite X1");
    expect(resource.type).toEqual("EQUIPMENT");
    expect(resource.isActive).toEqual(true);
  });
});
