import { FormEvent, FormEventHandler, ForwardedRef, RefObject, forwardRef, useMemo } from 'react';
import { useTextField } from '@react-aria/textfield';
import { useObjectRef } from '@react-aria/utils';

import { clsx } from 'clsx';

import { InputField, OtherInputFieldProps } from '../InputField/InputField';
import { InputLabel } from '../InputLabel/InputLabel';
import { InputMessage } from '../InputMessage/InputMessage';
import { Box } from '../Box/Box';
import { Button } from '../Button/Button';

import * as styles from './InputSearch.css';

export const InputSearchStyles = styles;

export type InputSearchProps = Omit<OtherInputFieldProps, 'error' | 'disabled'> & {
  /**
   * Called when the search is submitted, by Enter or the search button. Setting it wraps the field in a
   * `form`; without it there is no form and the button does nothing. The event isn't prevented, so call
   * `event.preventDefault()` to stay on the page.
   */
  onSubmit?: FormEventHandler<HTMLFormElement>;
  /**
   * Accessible name of the input. Ignored when `aria-labelledby` is set.
   * @default 'Search'
   */
  'aria-label'?: string;
  /** Id of an element that names the input. */
  'aria-labelledby'?: string;
  /**
   * Accessible name of the search button.
   * @default 'Search'
   */
  submitLabel?: string;
  /** Visible label above the field. It names the input, so `aria-label` isn't needed. */
  label?: string;
  /** Hint under the field, e.g. "Search the staff directory by name or email". */
  helperText?: string;
  /**
   * Shows the search button. Turn it off for a search that runs as you type, as in the workforce staff search.
   * @default true
   */
  showSubmitButton?: boolean;
  /**
   * Add `*` to the label when `required`. Only shows with a `label`.
   * @default true
   */
  showRequiredAsterisk?: boolean;
};

const INPUT_TYPE = 'search';

/**
 * A search field with a clear button and a search button. Handle `onSubmit` to run the search.
 *
 * @example
 * <InputSearch
 *   name="q"
 *   placeholder="Search"
 *   onSubmit={(event) => {
 *     event.preventDefault();
 *   }}
 * />
 */
export const InputSearch = forwardRef<HTMLInputElement, InputSearchProps>(
  (
    {
      id,
      name,
      placeholder,
      value,
      defaultValue,
      onBlur,
      onChange,
      onFocus,
      onSubmit,
      submitLabel = 'Search',
      label,
      helperText,
      showSubmitButton = true,
      required,
      showRequiredAsterisk = true,
      ...rest
    }: InputSearchProps,
    ref: ForwardedRef<HTMLInputElement>,
  ) => {
    // Convert the forwarded ref (which may be a callback) into an object ref that
    // React Aria’s `useTextField` can safely work with.
    const inputRef = useObjectRef(ref);

    const { inputProps, labelProps, descriptionProps } = useTextField(
      {
        id,
        name,
        placeholder,
        value,
        defaultValue,
        ...rest,
        label,
        description: helperText,
        // A visible label names the input; otherwise fall back to "Search"
        'aria-label': rest['aria-label'] ?? (rest['aria-labelledby'] || label ? undefined : 'Search'),
        type: INPUT_TYPE,
      },
      inputRef as RefObject<HTMLInputElement>,
    );

    const element = useMemo(() => {
      return typeof onSubmit === 'function' ? 'form' : 'div';
    }, [onSubmit]);

    const field = (
      <Box
        as={element}
        className={styles.container}
        onSubmit={onSubmit && ((event) => onSubmit(event as unknown as FormEvent<HTMLFormElement>))}
      >
        <InputField
          {...inputProps}
          className={clsx(styles.input, !showSubmitButton && styles.inputAlone)}
          clearable
          defaultValue={defaultValue}
          id={id}
          name={name}
          placeholder={placeholder}
          ref={inputRef}
          required={required}
          type={INPUT_TYPE}
          value={value}
          onBlur={onBlur}
          onChange={onChange}
          onFocus={onFocus}
        />
        {showSubmitButton && (
          <Button aria-label={submitLabel} className={styles.button} icon="search" type="submit" variant="primary" />
        )}
      </Box>
    );

    if (!label && !helperText) {
      return field;
    }

    return (
      <Box flexGrow={1}>
        {!!label && (
          <InputLabel
            htmlFor={inputProps.id}
            label={label}
            labelProps={labelProps}
            required={showRequiredAsterisk && required}
          />
        )}
        {field}
        {!!helperText && <InputMessage descriptionProps={descriptionProps} helperText={helperText} />}
      </Box>
    );
  },
);

InputSearch.displayName = 'InputSearch';
