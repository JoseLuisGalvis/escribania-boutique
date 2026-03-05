import styles from './Button.module.css'

/**
 * Button — Polymorphic button / anchor component.
 * Variants: primary | outline | ghost
 * Sizes: sm | md | lg
 *
 * @prop {string}   variant   - 'primary' | 'outline' | 'ghost'
 * @prop {string}   size      - 'sm' | 'md' | 'lg'
 * @prop {string}   [href]    - If set, renders as <a>
 * @prop {boolean}  [loading] - Shows spinner, disables interaction
 * @prop {boolean}  [fullWidth]
 * @prop {ReactNode} children
 */
function Button({
  variant = 'primary',
  size    = 'md',
  href,
  loading = false,
  fullWidth = false,
  className = '',
  children,
  ...rest
}) {
  const sizeClass = {
    sm: 'btn-sm',
    md: '',
    lg: 'btn-lg',
  }[size]

  const variantClass = {
    primary: 'btn btn-primary',
    outline: 'btn btn-outline-primary',
    ghost:   'btn btn-ghost',
  }[variant]

  const classes = [
    variantClass,
    sizeClass,
    fullWidth ? 'w-100' : '',
    loading   ? 'btn-loading' : '',
    styles.btn,
    className,
  ].filter(Boolean).join(' ')

  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    )
  }

  return (
    <button
      className={classes}
      disabled={loading || rest.disabled}
      {...rest}
    >
      {loading ? (
        <span className="d-flex align-items-center gap-2">
          <span
            className="spinner-border spinner-border-sm"
            role="status"
            aria-hidden="true"
          />
          Procesando…
        </span>
      ) : children}
    </button>
  )
}

export default Button
