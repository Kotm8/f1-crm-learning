import { DataSource } from "typeorm";
import { DATA_SOURCE_OPTIONS } from "./data-source-options";

export const AppDataSource = new DataSource(DATA_SOURCE_OPTIONS);
