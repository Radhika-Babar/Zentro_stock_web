
'use client';

import { useState } from 'react';
import {
    Control,
    Controller,
    FieldError,
    FieldValues,
    Path,
} from 'react-hook-form';

import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from '@/components/ui/popover';

import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
} from '@/components/ui/command';

import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Check, ChevronsUpDown } from 'lucide-react';
import { cn } from '@/lib/utils';

import countryList from 'react-select-country-list';

type CountrySelectProps = {
    value: string;
    onChange: (value: string) => void;
    onBlur?: () => void;
};

type CountrySelectFieldProps<T extends FieldValues> = {
    name: Path<T>;
    label: string;
    control: Control<T>;
    error?: FieldError;
    required?: boolean;
};

const countries = countryList().getData();

const getFlagEmoji = (countryCode: string) => {
    return String.fromCodePoint(
        ...countryCode
            .toUpperCase()
            .split('')
            .map((char) => 127397 + char.charCodeAt(0))
    );
};

const CountrySelect = ({
                           value,
                           onChange,
                           onBlur,
                       }: CountrySelectProps) => {
    const [open, setOpen] = useState(false);

    const selectedCountry = countries.find(
        (country) => country.value === value
    );

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger
                render={
                    <Button
                        id="country"
                        type="button"
                        variant="outline"
                        role="combobox"
                        aria-expanded={open}
                        aria-label="Select your country"
                        className="country-select-trigger w-full justify-between"
                        onBlur={onBlur}
                    />
                }
            >
                {selectedCountry ? (
                    <span className="flex items-center gap-2">
              <span>{getFlagEmoji(value)}</span>
              <span>{selectedCountry.label}</span>
            </span>
                ) : (
                    <span>Select your country...</span>
                )}

                <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
            </PopoverTrigger>

            <PopoverContent
                align="start"
                className="w-[var(--radix-popover-trigger-width)] p-0 bg-gray-800 border-gray-600"
            >
                <Command className="bg-gray-800">
                    <CommandInput
                        placeholder="Search countries..."
                        className="country-select-input"
                    />

                    <CommandEmpty className="country-select-empty">
                        No country found.
                    </CommandEmpty>

                    <CommandList className="max-h-60 scrollbar-hide-default">
                        <CommandGroup>
                            {countries.map((country) => (
                                <CommandItem
                                    key={country.value}
                                    value={`${country.label} ${country.value}`}
                                    onSelect={() => {
                                        onChange(country.value);
                                        setOpen(false);
                                    }}
                                    className="country-select-item"
                                >
                                    <Check
                                        className={cn(
                                            'mr-2 h-4 w-4 text-yellow-500',
                                            value === country.value
                                                ? 'opacity-100'
                                                : 'opacity-0'
                                        )}
                                    />

                                    <span className="flex items-center gap-2">
                    <span>{getFlagEmoji(country.value)}</span>
                    <span>{country.label}</span>
                  </span>
                                </CommandItem>
                            ))}
                        </CommandGroup>
                    </CommandList>
                </Command>
            </PopoverContent>
        </Popover>
    );
};

export function CountrySelectField<T extends FieldValues>({
                                                              name,
                                                              label,
                                                              control,
                                                              error,
                                                              required = false,
                                                          }: CountrySelectFieldProps<T>) {
    return (
        <div className="space-y-2">
            <Label htmlFor="country" className="form-label">
                {label}
            </Label>

            <Controller
                name={name}
                control={control}
                rules={{
                    required: required
                        ? `Please select ${label.toLowerCase()}`
                        : false,
                }}
                render={({ field }) => (
                    <CountrySelect
                        value={field.value ?? ''}
                        onChange={field.onChange}
                        onBlur={field.onBlur}
                    />
                )}
            />

            {error && (
                <p className="text-sm text-red-500">
                    {error.message}
                </p>
            )}

            <p className="text-xs text-gray-500">
                Helps us show market data and news relevant to you.
            </p>
        </div>
    );
}
