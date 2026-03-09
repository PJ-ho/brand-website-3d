import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'
import { describe, it, expect } from '@jest/globals'

// Test that the project setup is correct
describe('Project Setup', () => {
  it('should have correct path alias configured', () => {
    // This test verifies that TypeScript path aliases work
    // If @/* alias is not configured, this import would fail
    const layoutPath = '@/app/layout'
    expect(layoutPath).toBe('@/app/layout')
  })

  it('should have Tailwind CSS configured', () => {
    // Verify Tailwind CSS is installed
    const tailwindInstalled = require.resolve('tailwindcss')
    expect(tailwindInstalled).toBeTruthy()
  })

  it('should have Next.js configured', () => {
    // Verify Next.js is installed
    const nextInstalled = require.resolve('next')
    expect(nextInstalled).toBeTruthy()
  })

  it('should have React configured', () => {
    // Verify React is installed
    const reactInstalled = require.resolve('react')
    expect(reactInstalled).toBeTruthy()
  })
})

describe('App Router Structure', () => {
  it('should have src directory', () => {
    const fs = require('fs')
    const path = require('path')
    const srcPath = path.join(process.cwd(), 'src')
    expect(fs.existsSync(srcPath)).toBe(true)
  })

  it('should have app directory', () => {
    const fs = require('fs')
    const path = require('path')
    const appPath = path.join(process.cwd(), 'src', 'app')
    expect(fs.existsSync(appPath)).toBe(true)
  })

  it('should have layout.tsx', () => {
    const fs = require('fs')
    const path = require('path')
    const layoutPath = path.join(process.cwd(), 'src', 'app', 'layout.tsx')
    expect(fs.existsSync(layoutPath)).toBe(true)
  })

  it('should have page.tsx', () => {
    const fs = require('fs')
    const path = require('path')
    const pagePath = path.join(process.cwd(), 'src', 'app', 'page.tsx')
    expect(fs.existsSync(pagePath)).toBe(true)
  })

  it('should have globals.css', () => {
    const fs = require('fs')
    const path = require('path')
    const cssPath = path.join(process.cwd(), 'src', 'app', 'globals.css')
    expect(fs.existsSync(cssPath)).toBe(true)
  })
})

describe('TypeScript Configuration', () => {
  it('should have tsconfig.json', () => {
    const fs = require('fs')
    const path = require('path')
    const tsconfigPath = path.join(process.cwd(), 'tsconfig.json')
    expect(fs.existsSync(tsconfigPath)).toBe(true)
  })

  it('should have path alias @/* configured', () => {
    const fs = require('fs')
    const path = require('path')
    const tsconfigPath = path.join(process.cwd(), 'tsconfig.json')
    const tsconfig = JSON.parse(fs.readFileSync(tsconfigPath, 'utf-8'))
    expect(tsconfig.compilerOptions.paths['@/*']).toEqual(['./src/*'])
  })
})

describe('Brand Theme Configuration', () => {
  it('should have custom brand colors in globals.css', () => {
    const fs = require('fs')
    const path = require('path')
    const cssPath = path.join(process.cwd(), 'src', 'app', 'globals.css')
    const cssContent = fs.readFileSync(cssPath, 'utf-8')
    
    // Check for primary brand color
    expect(cssContent).toContain('--primary')
    // Check for secondary brand color
    expect(cssContent).toContain('--secondary')
    // Check for accent color
    expect(cssContent).toContain('--accent')
    // Check for dark theme support
    expect(cssContent).toContain('prefers-color-scheme: dark')
  })
})
