import { FocusEvent, forwardRef, useEffect, useRef, useState } from 'react';

import { InputPhone, InputPhoneOnChangeFn, InputPhoneProps } from './InputPhone';
import icons from '../Icon/icons';
import DocsPage from '../../../utils/DocsPage';
import { Variant, VariantSections, Variants } from '../../../../../stories/components';

import Docs from './InputPhone.docs.mdx';

export default {
  title: 'Transactional Components/InputPhone',
  component: InputPhone,
  argTypes: {
    id: { control: false },
    name: {
      control: {
        type: 'text',
      },
    },
    label: {
      control: {
        type: 'text',
      },
    },
    subheading: {
      control: {
        type: 'text',
      },
    },
    placeholder: {
      control: {
        type: 'text',
      },
    },
    helperText: {
      control: {
        type: 'text',
      },
    },
    errorMessage: {
      control: {
        type: 'text',
      },
    },
    disabled: {
      control: {
        type: 'boolean',
      },
    },
    required: {
      control: {
        type: 'boolean',
      },
    },
    showRequiredAsterisk: {
      control: {
        type: 'boolean',
      },
    },
    clearable: {
      control: {
        type: 'boolean',
      },
    },
    international: {
      control: {
        type: 'boolean',
      },
    },
    defaultCountry: {
      options: ['NZ', 'AU', 'US', 'CA', 'GB'],
      control: { type: 'select' },
    },
    tertiaryLabel: {
      control: {
        type: 'text',
      },
    },
    tertiaryLabelAs: {
      options: ['a', 'button', 'text'],
      control: { type: 'radio' },
    },
    href: {
      if: { arg: 'tertiaryLabelAs', eq: 'a' },
      control: { type: 'text' },
    },
    tertiaryLabelIcon: {
      options: ['', ...Object.keys(icons)],
      control: { type: 'select' },
    },
    tertiaryLabelIconPosition: {
      options: ['left', 'right'],
      control: { type: 'radio' },
    },
    tertiaryLabelTooltip: {
      control: {
        type: 'text',
      },
    },
    // The stories set the number themselves
    value: { control: false },
    onChange: { control: false },
    onBlur: { control: false },
    onFocus: { control: false },
    onTertiaryLabelClick: { control: false },
  },
  args: {
    label: 'Label',
    subheading: 'Subheading',
    helperText: 'Helper text',
    tertiaryLabel: 'Tertiary label',
    tertiaryLabelAs: 'button',
    tertiaryLabelIconPosition: 'left',
    name: 'phone',
    defaultCountry: 'NZ',
    disabled: false,
    required: false,
    showRequiredAsterisk: true,
    clearable: false,
    international: false,
  },
  parameters: {
    controls: {
      // ARIA wiring props, and props InputPhone ignores (`error` comes from `errorMessage`; use `value` not `defaultValue`)
      exclude: ['as', 'htmlFor', 'labelProps', 'descriptionProps', 'errorMessageProps', 'error', 'defaultValue'],
    },
    docs: {
      page: () => <DocsPage docs={Docs} />,
    },
  },
};

/**
 * InputPhone is controlled only, so keep the number in state: typing and the clear button then work in the stories.
 * `value` is the starting number.
 */
const InteractiveInputPhone = forwardRef<HTMLInputElement, InputPhoneProps>(
  ({ value: initialValue, onChange, ...props }, ref) => {
    const [value, setValue] = useState<string | undefined>(initialValue);

    const handleChange: InputPhoneOnChangeFn = (newValue) => {
      setValue(newValue);
      onChange?.(newValue);
    };

    return <InputPhone {...props} ref={ref} value={value} onChange={handleChange} />;
  },
);
InteractiveInputPhone.displayName = 'InteractiveInputPhone';

// Each field gets its own id and name, as they're shown together
export const Overview = () => (
  <VariantSections>
    <Variants minWidth="280px">
      <Variant label="Empty">
        <InteractiveInputPhone id="phone-empty" label="Mobile number" name="phone-empty" />
      </Variant>
      <Variant label="Placeholder and helper text">
        <InteractiveInputPhone
          helperText="We'll text you a code"
          id="phone-placeholder"
          label="Mobile number"
          name="phone-placeholder"
          placeholder="021 123 4567"
        />
      </Variant>
      <Variant label="Filled">
        <InteractiveInputPhone id="phone-filled" label="Mobile number" name="phone-filled" value="+6421123456" />
      </Variant>
      <Variant label="Subheading, tertiary label, required">
        <InteractiveInputPhone
          id="phone-required"
          label="Mobile number"
          name="phone-required"
          required
          subheading="So we can remind you"
          tertiaryLabel="Why we ask"
          tertiaryLabelAs="text"
        />
      </Variant>
    </Variants>
    <Variants minWidth="280px" title="Countries and formats">
      <Variant label="Another country">
        <InteractiveInputPhone id="phone-us" label="Mobile number" name="phone-us" value="+14155551234" />
      </Variant>
      <Variant label="International format">
        <InteractiveInputPhone
          id="phone-international"
          international
          label="Mobile number"
          name="phone-international"
          value="+6421123456"
        />
      </Variant>
      <Variant label="Clearable">
        <InteractiveInputPhone
          clearable
          id="phone-clearable"
          label="Mobile number"
          name="phone-clearable"
          value="+6421123456"
        />
      </Variant>
    </Variants>
    <Variants minWidth="280px" title="States">
      <Variant label="Error">
        <InteractiveInputPhone
          errorMessage="Enter a valid phone number"
          id="phone-error"
          label="Mobile number"
          name="phone-error"
          value="+64211"
        />
      </Variant>
      <Variant label="Disabled">
        <InteractiveInputPhone
          disabled
          id="phone-disabled"
          label="Mobile number"
          name="phone-disabled"
          value="+6421123456"
        />
      </Variant>
    </Variants>
    <Variants minWidth="280px" title="Long content">
      <Variant label="Long label">
        <InteractiveInputPhone
          helperText="We'll only use this to send you reminders about your appointments and results"
          id="phone-long"
          label="Which mobile number should we text appointment reminders to?"
          name="phone-long"
          value="+6421123456"
        />
      </Variant>
    </Variants>
  </VariantSections>
);
Overview.parameters = { controls: { disable: true } };

export const Default = (args: InputPhoneProps) => <InteractiveInputPhone {...args} value="" />;

/**
 * Example with forwarding a ref, and using it
 * to focus() the underlying <input /> field
 * @param args
 * @constructor
 */
export const WithFocus = (args: InputPhoneProps) => {
  const ref = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    ref?.current?.focus();
  }, [ref]);

  return <InteractiveInputPhone {...args} ref={ref} value="+6421123456" />;
};

export const Filled = (args: InputPhoneProps) => <InteractiveInputPhone {...args} value="+6421123456" />;
export const USExample = (args: InputPhoneProps) => <InteractiveInputPhone {...args} value="+1(415) 555-1234" />;
export const InternationalExample = (args: InputPhoneProps) => <InteractiveInputPhone {...args} value="ZZ 123456" />;
export const Error = (args: InputPhoneProps) => (
  <InteractiveInputPhone {...args} errorMessage="Please enter a valid phone number" value="+6421123456" />
);
export const Disabled = (args: InputPhoneProps) => <InteractiveInputPhone {...args} disabled value="+6421123456" />;

export const OnFocusAndBlurEvent = (args: InputPhoneProps) => {
  const handleBlur = (e: FocusEvent<HTMLInputElement>) => {
    e.target.style.backgroundColor = '';
  };

  const handleFocus = (e: FocusEvent<HTMLInputElement>) => {
    e.target.style.backgroundColor = 'yellow';
  };
  return <InteractiveInputPhone {...args} value="+6421123456" onBlur={handleBlur} onFocus={handleFocus} />;
};
