import type { Schema, Struct } from '@strapi/strapi';

export interface ProjectMetric extends Struct.ComponentSchema {
  collectionName: 'components_project_metrics';
  info: {
    description: 'A single statistical callout (e.g. +140% Conversion Rate)';
    displayName: 'Metric';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
    value: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ProjectTech extends Struct.ComponentSchema {
  collectionName: 'components_project_teches';
  info: {
    description: 'A single technology badge (e.g. React) with a visual tier';
    displayName: 'Tech';
  };
  attributes: {
    name: Schema.Attribute.String & Schema.Attribute.Required;
    tier: Schema.Attribute.Enumeration<['frontend', 'backend']> &
      Schema.Attribute.DefaultTo<'frontend'>;
  };
}

declare module '@strapi/strapi' {
  export namespace Public {
    export interface ComponentSchemas {
      'project.metric': ProjectMetric;
      'project.tech': ProjectTech;
    }
  }
}
