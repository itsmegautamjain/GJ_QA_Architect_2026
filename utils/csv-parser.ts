import { parse } from 'csv-parse/sync';
import fs from 'fs';

type ProductNavigationData = {
    produceCategory: string;
    subProduceCategory: string;
    product: string;
}

export function parseCSV(filePath: string): ProductNavigationData[] {
    return parse<ProductNavigationData>(fs.readFileSync(filePath), {
        columns: true,
        skip_empty_lines: true,
        encoding: 'utf-8',
    });
}