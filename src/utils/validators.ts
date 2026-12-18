export function required(value: string, message: string): string | null {
  return value.length === 0 ? message : null
}

// The API counts Unicode code points, while HTML length limits count UTF-16 units.
export function minLength(value: string, minimum: number, message: string): string | null {
  return Array.from(value).length < minimum ? message : null
}

export function maxLength(value: string, maximum: number, message: string): string | null {
  return Array.from(value).length > maximum ? message : null
}

export function matches(value: string, expected: string, message: string): string | null {
  return value === expected ? null : message
}

export function validateEmail(email: string, typeMismatch: boolean): string | null {
  const requiredError = required(email, 'Informe seu e-mail.')
  if (requiredError) return requiredError

  if (email.length > 255 || typeMismatch || !/^[^@.]+(?:\.[^@.]+)*@.+\.[a-z]+$/i.test(email)) {
    return 'Informe um e-mail válido.'
  }

  return null
}

export function validatePasswordByteLength(password: string): string | null {
  if (new TextEncoder().encode(password).byteLength > 72) {
    return 'A senha excede o tamanho permitido.'
  }

  return null
}
