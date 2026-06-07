import { InMemoryResourcesRepository } from "@test/repositories/in-memory-resources.repository";
import { FetchResourcesUseCase } from "./fetch-resources.use-case";
import { makeResource } from "@test/factories/make-resource";

let resourcesRepository: InMemoryResourcesRepository;
let sut: FetchResourcesUseCase;

describe("Fetch Resources Use Case", () => {
  beforeEach(() => {
    resourcesRepository = new InMemoryResourcesRepository();
    sut = new FetchResourcesUseCase(resourcesRepository);
  });

  it("should be able to fetch resources", async () => {
    const firtsResource = makeResource();
    const secondResource = makeResource({ type: "ROOM" });
    const thirdResource = makeResource();

    await resourcesRepository.create(firtsResource);
    await resourcesRepository.create(secondResource);
    await resourcesRepository.create(thirdResource);

    const result = await sut.execute();

    expect(result.meta).toBeTruthy();
    expect(result.resources).toBeTruthy();

    expect(result.meta.page).toEqual(1);
    expect(result.meta.perPage).toEqual(20);
    expect(result.meta.total).toEqual(3);
    expect(result.meta.totalPages).toEqual(1);

    expect(result.resources).toHaveLength(3);

    expect(result.resources[0].name).toEqual(firtsResource.name);
    expect(result.resources[1].name).toEqual(secondResource.name);
    expect(result.resources[2].name).toEqual(thirdResource.name);
    
    expect(result.resources[1].type).toEqual("ROOM");

    expect(result.resources[2].isActive).toBe(true);
  });

  it("should be able to fetch resources with pagination", async () => {
    for (let i = 1; i <= 22; i++) {
      const resource = makeResource({ name: `Resource ${i}` });

      await resourcesRepository.create(resource);
    }

    const result = await sut.execute({ page: 2 });

    expect(result.meta.page).toEqual(2);
    expect(result.meta.total).toEqual(22);
    expect(result.meta.totalPages).toEqual(2);

    expect(result.resources).toHaveLength(2);
    expect(result.resources[0].name).toEqual("Resource 21");
    expect(result.resources[1].name).toEqual("Resource 22");
  });

  it("should be able to fetch resources with query", async () => {
    const computerResource = makeResource({ name: "Computer" });
    const monitorResource = makeResource({ name: "Monitor" });
    const projectorResource = makeResource({ name: "Projector" });

    await resourcesRepository.create(computerResource);
    await resourcesRepository.create(monitorResource);
    await resourcesRepository.create(projectorResource);

    const result = await sut.execute({ query: "Com" });

    expect(result.meta.page).toEqual(1);
    expect(result.meta.total).toEqual(1);
    expect(result.meta.totalPages).toEqual(1);

    expect(result.resources).toHaveLength(1);
    expect(result.resources[0].name).toEqual("Computer");
  });

  it("should be able to fetch resources with type", async () => {
    const computerResource = makeResource({ type: "EQUIPMENT" });
    const monitorResource = makeResource({ type: "EQUIPMENT" });
    const roomResource = makeResource({ type: "ROOM" });
    const tableResource = makeResource({ type: "EQUIPMENT" });

    await resourcesRepository.create(computerResource);
    await resourcesRepository.create(monitorResource);
    await resourcesRepository.create(roomResource);
    await resourcesRepository.create(tableResource);

    const result = await sut.execute({ type: "EQUIPMENT" });

    expect(result.meta.page).toEqual(1);
    expect(result.meta.total).toEqual(3);
    expect(result.meta.totalPages).toEqual(1);

    expect(result.resources).toHaveLength(3);
    expect(result.resources[0].name).toEqual(computerResource.name);
    expect(result.resources[1].name).toEqual(monitorResource.name);
    expect(result.resources[2].name).toEqual(tableResource.name);
  });
});
