import AssimilacaoItemBase from './base-item.mjs';

export default class AssimilacaoSpell extends AssimilacaoItemBase {
  static LOCALIZATION_PREFIXES = [
    'ASSIMILACAO.Item.base',
    'ASSIMILACAO.Item.Spell',
  ];

  static defineSchema() {
    const fields = foundry.data.fields;
    const schema = super.defineSchema();

    schema.spellLevel = new fields.NumberField({
      required: true,
      nullable: false,
      integer: true,
      initial: 1,
      min: 0,
      max: 9,
    });

    return schema;
  }
}
