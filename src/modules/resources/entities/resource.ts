import { ResourceAlreadyActiveError } from "./errors/resource-already-active.error";
import { ResourceAlreadyInactiveError } from "./errors/resource-already-inactive.error";

export type ResourceType = "ROOM" | "EQUIPMENT";

export interface CreateResourceData {
  name: string;
  type: ResourceType;
}

export interface UpdateResourceData {
  name?: string;
  type?: ResourceType;
  isActive?: boolean;
}

export class Resource {
  id: string;
  name: string;
  type: ResourceType;
  isActive: boolean;
  createdAt: Date;
  
  private activate() {
    if (this.isActive) {
      throw new ResourceAlreadyActiveError();
    }

    this.isActive = true;
  }

  private deactive() {
    if (!this.isActive) {
      throw new ResourceAlreadyInactiveError();
    }

    this.isActive = false;
  }

  toggle() {
    if (this.isActive) {
      this.deactive();
    } else {
      this.activate();
    }
  }

  static create(data: {
    id: string;
    name: string;
    type: ResourceType;
    isActive: boolean;
    createdAt: Date;
  }) {
    const resource = new Resource();
    
    resource.id = data.id;
    resource.name = data.name;
    resource.type = data.type;
    resource.isActive = data.isActive;
    resource.createdAt = data.createdAt;

    return resource;
  }
}
