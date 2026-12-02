import { useId, useState, type InputHTMLAttributes, type ReactNode, type Ref } from 'react';
import { EyeIcon, EyeOffIcon } from './icons';

export type AppTextFieldSize = 'sm' | 'md' | 'lg';
export type AppTextFieldVariant = 'soft' | 'surface';

export interface AppTextFieldProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  ref?: Ref<HTMLInputElement>;
  /** Etiqueta superior del campo (se muestra en mayúsculas según DESIGN.md). */
  label?: string;
  /** Texto de ayuda inferior cuando no hay error activo. */
  helperText?: string;
  /** Mensaje de error de validación; activa el estado visual y aria-invalid. */
  error?: string;
  /** Icono o elemento decorativo al inicio del campo. */
  leftIcon?: ReactNode;
  /** Icono o acción personalizada al final del campo (reemplaza el toggle de contraseña). */
  rightIcon?: ReactNode;
  /** Muestra el botón para alternar visibilidad cuando `type="password"`. */
  showPasswordToggle?: boolean;
  /** Escala de altura y espaciado del campo. */
  size?: AppTextFieldSize;
  /** Estilo visual: `soft` (neumórfico hundido) o `surface` (blanco-hielo elevado). */
  variant?: AppTextFieldVariant;
  /** Usa tipografía monoespaciada tabular (`Spline Sans Mono`) para dosis o códigos. */
  monospace?: boolean;
  /** Ocupa todo el ancho disponible del contenedor padre. */
  fullWidth?: boolean;
  /** Clases adicionales para el contenedor raíz. */
  containerClassName?: string;
  /** Clases adicionales para la etiqueta `<label>`. */
  labelClassName?: string;
  /** Clases adicionales para la caja redondeada del input. */
  inputWrapperClassName?: string;
}

const SIZE_WRAPPER_CLASSES: Record<AppTextFieldSize, string> = {
  sm: 'min-h-[42px] rounded-2xl px-3.5 gap-2.5',
  md: 'min-h-[52px] rounded-[20px] px-4 gap-3',
  lg: 'min-h-[56px] rounded-[20px] px-5 gap-3.5',
};

const SIZE_INPUT_CLASSES: Record<AppTextFieldSize, string> = {
  sm: 'text-xs leading-[18px]',
  md: 'text-sm leading-5',
  lg: 'text-[15px] leading-[22px]',
};

const SIZE_ICON_CLASSES: Record<AppTextFieldSize, string> = {
  sm: '[&_svg]:size-4',
  md: '[&_svg]:size-5',
  lg: '[&_svg]:size-5',
};

function joinClasses(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ');
}

/**
 * Campo de texto genérico Soft UI para formularios de MediControl (`DESIGN.md`).
 * Soporta iconos laterales, toggle automático de contraseña, estados de error/ayuda
 * y compatibilidad directa con formularios controlados y no controlados (`ref`).
 */
export function AppTextField({
  ref,
  id,
  label,
  helperText,
  error,
  leftIcon,
  rightIcon,
  showPasswordToggle = true,
  size = 'md',
  variant = 'soft',
  monospace = false,
  fullWidth = true,
  type = 'text',
  required,
  disabled,
  containerClassName,
  labelClassName,
  inputWrapperClassName,
  className,
  'aria-describedby': ariaDescribedBy,
  ...inputProps
}: AppTextFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const errorId = `${inputId}-error`;
  const helperId = `${inputId}-helper`;

  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const isPasswordType = type === 'password';
  const hasPasswordToggle = isPasswordType && showPasswordToggle && !rightIcon;
  const resolvedType = isPasswordType && isPasswordVisible ? 'text' : type;
  const hasError = Boolean(error);

  const describedByIds = [
    ariaDescribedBy,
    hasError ? errorId : helperText ? helperId : undefined,
  ]
    .filter(Boolean)
    .join(' ');

  const variantClasses = hasError
    ? 'bg-error-container/35 border-error/80 shadow-soft-input-error focus-within:bg-surface-ice focus-within:border-error focus-within:shadow-soft-input-error'
    : variant === 'surface'
      ? 'bg-surface-ice border-outline-variant/80 shadow-soft-card focus-within:border-brand-indigo focus-within:shadow-soft-input-focus'
      : 'bg-surface-variant/85 border-outline-variant/70 shadow-soft-input focus-within:bg-surface-ice focus-within:border-brand-indigo focus-within:shadow-soft-input-focus';

  return (
    <div
      className={joinClasses(
        'flex flex-col',
        fullWidth ? 'w-full' : 'w-auto',
        containerClassName,
      )}
    >
      {label ? (
        <label
          htmlFor={inputId}
          className={joinClasses(
            'mb-2 pl-1 font-display text-[11px] font-semibold leading-[14px] tracking-[0.8px] uppercase text-on-surface-variant select-none',
            disabled && 'opacity-60',
            labelClassName,
          )}
        >
          {label}
          {required ? (
            <span className="ml-0.5 text-error" aria-hidden="true">
              *
            </span>
          ) : null}
        </label>
      ) : null}

      <div
        className={joinClasses(
          'group relative flex items-center border transition-[background-color,border-color,box-shadow] duration-150 ease-out',
          SIZE_WRAPPER_CLASSES[size],
          variantClasses,
          disabled && 'cursor-not-allowed opacity-60 bg-surface-variant/50',
          inputWrapperClassName,
        )}
      >
        {leftIcon ? (
          <span
            aria-hidden="true"
            className={joinClasses(
              'flex shrink-0 items-center justify-center transition-colors duration-150 ease-out',
              SIZE_ICON_CLASSES[size],
              hasError
                ? 'text-error'
                : 'text-on-surface-variant group-focus-within:text-primary',
            )}
          >
            {leftIcon}
          </span>
        ) : null}

        <input
          ref={ref}
          id={inputId}
          type={resolvedType}
          required={required}
          disabled={disabled}
          aria-invalid={hasError || undefined}
          aria-describedby={describedByIds || undefined}
          className={joinClasses(
            'w-full min-w-0 bg-transparent text-on-surface placeholder:text-outline outline-none disabled:cursor-not-allowed',
            monospace
              ? 'font-mono font-medium tabular-nums text-[13px] leading-[18px]'
              : joinClasses('font-sans font-normal', SIZE_INPUT_CLASSES[size]),
            isPasswordType &&
            !isPasswordVisible &&
            'tracking-[0.18em] placeholder:tracking-normal',
            className,
          )}
          {...inputProps}
        />

        {hasPasswordToggle ? (
          <button
            type="button"
            disabled={disabled}
            onClick={() => setIsPasswordVisible((visible) => !visible)}
            aria-label={isPasswordVisible ? 'Ocultar contraseña' : 'Mostrar contraseña'}
            aria-pressed={isPasswordVisible}
            className={joinClasses(
              'flex shrink-0 items-center justify-center rounded-full p-1.5 text-on-surface-variant transition-[color,background-color,transform] duration-150 ease-out',
              'hover:bg-primary/8 hover:text-primary active:scale-95',
              'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-indigo',
              'disabled:pointer-events-none',
              SIZE_ICON_CLASSES[size],
            )}
          >
            {isPasswordVisible ? <EyeOffIcon /> : <EyeIcon />}
          </button>
        ) : rightIcon ? (
          <span
            className={joinClasses(
              'flex shrink-0 items-center justify-center text-on-surface-variant',
              SIZE_ICON_CLASSES[size],
            )}
          >
            {rightIcon}
          </span>
        ) : null}
      </div>

      {hasError ? (
        <p
          id={errorId}
          role="alert"
          className="mt-1.5 pl-1 font-sans text-xs font-normal leading-[18px] tracking-[0.1px] text-error"
        >
          {error}
        </p>
      ) : helperText ? (
        <p
          id={helperId}
          className="mt-1.5 pl-1 font-sans text-xs font-normal leading-[18px] tracking-[0.1px] text-on-surface-variant"
        >
          {helperText}
        </p>
      ) : null}
    </div>
  );
}
