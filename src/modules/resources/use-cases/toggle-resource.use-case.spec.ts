import { InMemoryResourcesRepository } from "@test/repositories/in-memory-resources.repository";
import { ToggleResourceUseCase } from "./toggle-resource.use-case";

let resourcesRepository: InMemoryResourcesRepository;
let sut: ToggleResourceUseCase;

describe("Toggle Resource Use Case", () => {
  beforeEach(() => {
    resourcesRepository = new InMemoryResourcesRepository();
    sut = new ToggleResourceUseCase(resourcesRepository);
  });

  it("should be able to toggle a active resource to inactive", async () => {
    const resource = await resourcesRepository.create({
      name: "Resource 1",
      type: "ROOM",
    });

    await sut.execute({
      resourceId: resource.id,
    });

    expect(resource.isActive).toBe(false);
  });

  it("should be able to toggle a inactive resource to active", async () => {
    const resource = await resourcesRepository.create({
      name: "Resource 1",
      type: "ROOM",
    });

    await sut.execute({
      resourceId: resource.id,
    });
    
    await sut.execute({
      resourceId: resource.id,
    });

    expect(resource.isActive).toBe(true);
  });
});
