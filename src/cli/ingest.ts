import { ingestAllMakesAndTypes } from '../ingest/ingest.service';
import { logger } from '../logger';

async function run() {
  try {
    await ingestAllMakesAndTypes();
  } catch (err: unknown) {
    if (err instanceof Error) {
      logger.fatal(
        { err: err.message, stack: err.stack },
        'Ingestion failed fatally'
      );
    } else {
      logger.fatal({ err }, 'Ingestion failed fatally');
    }
    process.exit(1);
  }
  process.exit(0);
}

run();
