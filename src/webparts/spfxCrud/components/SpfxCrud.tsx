import * as React from "react";
import { useState, useEffect } from "react";
import type { ISpfxCrudProps } from "./ISpfxCrudProps";
import Service from "./Service";

const SpfxCrud: React.FC<ISpfxCrudProps> = (props) => {
  const [items, setitems] = useState<any[]>([]);
  const service = new Service(props.context);

  const loaditems = async (): Promise<void> => {
    try {
      const data: any[] = await service.getlistitems();
      setitems(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    void loaditems();
  }, []);

  const additem = async (): Promise<void> => {
    await service.createlistitem("Sathish Kumar", 26);
    void loaditems();
  };

  const updateitem = async (id: number): Promise<void> => {
    await service.updatelistitems(id, "Sathish Kumar Ramasamy", 25, "60");
    void loaditems();
  };

  const deleteitem = async (id: number): Promise<void> => {
    await service.deletelistitems(id);
    void loaditems();
  };

  return (
    <div>
      Hii, Spfx FC Crud
      <button onClick={() => additem()}>Create</button>
      <ul>
        {items.map((item) => (
          <li key={item.Id}>
            {item.Title}-{item.Age}
            <button onClick={() => updateitem(item.Id)}>Update</button>
            <button onClick={() => deleteitem(item.Id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SpfxCrud;
