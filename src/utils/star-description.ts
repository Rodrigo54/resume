const STAR_TAGS = ['results', 'situation', 'task', 'action'] as const;

type StarTag = (typeof STAR_TAGS)[number];

// Resultado primeiro: é o que o recrutador procura na leitura rápida (fórmula XYZ)
const FIRST_TAG: StarTag = 'results';
const TAG_PATTERN = /<(\/?)([^<>]*)>/g;

function isStarTag(name: string): name is StarTag {
  return (STAR_TAGS as readonly string[]).includes(name);
}

function readTag(name: string, isClosing: boolean, openTag: StarTag | undefined, description: string): StarTag {
  if (!isStarTag(name)) {
    throw new Error(`Tag desconhecida <${name}> na descrição: "${description}"`);
  }
  if (isClosing ? openTag !== name : openTag !== undefined) {
    throw new Error(`Tag <${name}> aninhada ou fechada fora de ordem na descrição: "${description}"`);
  }
  return name;
}

function collectOpenedTags(description: string): StarTag[] {
  const opened: StarTag[] = [];
  let openTag: StarTag | undefined;

  for (const [, slash, name] of description.matchAll(TAG_PATTERN)) {
    const isClosing = slash === '/';
    const tag = readTag(name, isClosing, openTag, description);
    if (isClosing) {
      openTag = undefined;
    } else if (opened.includes(tag)) {
      throw new Error(`Tag <${tag}> repetida na descrição: "${description}"`);
    } else {
      opened.push(tag);
      openTag = tag;
    }
  }

  if (openTag) {
    throw new Error(`Tag <${openTag}> sem fechamento na descrição: "${description}"`);
  }
  return opened;
}

/**
 * Valida uma descrição marcada com as tags S.T.A.R. e devolve o texto corrido, sem as tags.
 * Lança erro se faltar tag, se alguma repetir, aninhar, ficar aberta ou se a primeira não for `<results>`.
 */
export function parseStarDescription(description: string): string {
  const opened = collectOpenedTags(description);
  const missing = STAR_TAGS.filter((tag) => !opened.includes(tag));
  if (missing.length > 0) {
    throw new Error(`Descrição sem as tags ${missing.join(', ')}: "${description}"`);
  }
  if (opened[0] !== FIRST_TAG) {
    throw new Error(`A descrição deve começar pela tag <${FIRST_TAG}>: "${description}"`);
  }
  return description.replace(TAG_PATTERN, '');
}
