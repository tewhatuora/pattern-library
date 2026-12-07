import { useState } from 'react';
import { useArgs } from 'storybook/preview-api';

import { Checkbox, CheckboxProps } from './Checkbox';
import DocsPage from '../../../utils/DocsPage';
import { Variant, VariantSections, Variants } from '../../../../../stories/components';

import Docs from './Checkbox.docs.mdx';

export default {
  title: 'Transactional Components/Checkbox',
  component: Checkbox,
  parameters: {
    controls: {
      // Hides the Box layout props, which aren't specific to Checkbox
      include: [
        'label',
        'heading',
        'id',
        'name',
        'required',
        'checked',
        'indeterminate',
        'disabled',
        'error',
        'onCheckedChange',
      ],
    },
    docs: {
      page: () => <DocsPage docs={Docs} />,
    },
  },
  argTypes: {
    label: {
      control: {
        type: 'text',
      },
    },
    heading: {
      control: {
        type: 'text',
      },
    },
    id: { control: false },
    name: { control: false },
    onCheckedChange: { control: false },
    checked: {
      control: {
        type: 'boolean',
      },
    },
    indeterminate: {
      control: {
        type: 'boolean',
      },
    },
    required: {
      control: {
        type: 'boolean',
      },
    },
    disabled: {
      control: {
        type: 'boolean',
      },
    },
    error: {
      control: {
        type: 'boolean',
      },
    },
  },
  args: {
    // Links the visible label to the checkbox, so each story is named
    id: 'checkbox',
    checked: false,
    indeterminate: false,
  },
};

// Each Checkbox needs a unique id, as its label is linked to it
const overviewId = (label: string) => `checkbox-overview-${label.toLowerCase().replace(/\W+/g, '-')}`;

/** Holds its own state so the Overview checkboxes can be toggled. Clicking an indeterminate one makes it checked. */
const OverviewCheckbox = (props: CheckboxProps) => {
  const [checked, setChecked] = useState(props.checked);
  const [indeterminate, setIndeterminate] = useState(props.indeterminate);
  const handleCheckedChange = (value: boolean) => {
    setChecked(value);
    setIndeterminate(false);
  };

  return <Checkbox {...props} checked={checked} indeterminate={indeterminate} onCheckedChange={handleCheckedChange} />;
};

const states = [
  { label: 'Unchecked', checked: false },
  { label: 'Checked', checked: true },
  { label: 'Indeterminate', checked: true, indeterminate: true },
];

export const Overview = () => (
  <VariantSections>
    <Variants>
      {states.map((state) => (
        <Variant key={state.label} label={state.label}>
          <OverviewCheckbox {...state} id={overviewId(state.label)} />
        </Variant>
      ))}
    </Variants>
    <Variants title="Disabled">
      {states.map((state) => (
        <Variant key={state.label} label={state.label}>
          <OverviewCheckbox {...state} disabled id={overviewId(`Disabled ${state.label}`)} />
        </Variant>
      ))}
    </Variants>
    <Variants title="Error">
      {states.map((state) => (
        <Variant key={state.label} label={state.label}>
          <OverviewCheckbox {...state} error id={overviewId(`Error ${state.label}`)} />
        </Variant>
      ))}
    </Variants>
    <Variants title="Heading and required">
      <Variant label="With heading">
        <OverviewCheckbox checked={false} heading="Heading" id={overviewId('With heading')} label="Label" />
      </Variant>
      <Variant label="Required">
        <OverviewCheckbox checked={false} id={overviewId('Required')} label="Label" required />
      </Variant>
      <Variant label="Required with heading">
        <OverviewCheckbox
          checked={false}
          heading="Heading"
          id={overviewId('Required with heading')}
          label="Label"
          required
        />
      </Variant>
    </Variants>
    <Variants minWidth="280px" title="Long label">
      <Variant label="Wraps beside the checkbox">
        <OverviewCheckbox
          checked
          heading="A heading that is long enough to wrap"
          id={overviewId('Long label')}
          label="A long label that wraps onto several lines when there isn't enough room for it on one line"
        />
      </Variant>
    </Variants>
  </VariantSections>
);
Overview.parameters = { controls: { disable: true } };

/** The playground: every prop has a control, and clicking the Checkbox updates the `checked` control. */
export const Default = (args: CheckboxProps) => {
  const [, updateArgs] = useArgs();
  const handleCheckedChange = (checked: boolean) => {
    // Radix reports true when an indeterminate Checkbox is clicked, so clear indeterminate or it stays mixed
    updateArgs({ checked, indeterminate: false });
    args.onCheckedChange?.(checked);
  };

  return <Checkbox {...args} onCheckedChange={handleCheckedChange} />;
};

export const Checked = {
  render: Default,
  args: {
    checked: true,
    label: 'Checked',
  },
};
export const Indeterminate = {
  render: Default,
  args: {
    checked: true,
    indeterminate: true,
    label: 'Indeterminate',
  },
};
export const Disabled = {
  render: Default,
  args: {
    disabled: true,
    label: 'Disabled',
  },
  parameters: {
    a11y: {
      // Disabled controls and their labels are exempt from WCAG contrast (1.4.3 inactive components).
      config: { rules: [{ id: 'color-contrast', enabled: false }] },
    },
  },
};
export const CheckedAndDisabled = {
  render: Default,
  args: {
    disabled: true,
    checked: true,
    heading: 'Checked',
    label: 'Disabled',
  },
  parameters: {
    a11y: {
      // Disabled controls and their labels are exempt from WCAG contrast (1.4.3 inactive components).
      config: { rules: [{ id: 'color-contrast', enabled: false }] },
    },
  },
};
export const Error = {
  render: Default,
  args: {
    error: true,
    label: 'Error',
  },
};

Default.args = {
  checked: true,
  indeterminate: false,
  label: 'Label',
  heading: 'Heading',
  required: false,
  id: 'checkbox',
};
