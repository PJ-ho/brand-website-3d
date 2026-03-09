import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { ThreeCanvas } from "@/components/ThreeCanvas";
import { TestScene } from "@/components/TestScene";
import { SceneLights } from "@/components/SceneLights";

// Mock WebGL context
const mockWebGLContext = {
  getExtension: vi.fn(),
  getParameter: vi.fn(() => 1),
  getSupportedExtensions: vi.fn(() => []),
  createBuffer: vi.fn(),
  createProgram: vi.fn(),
  createShader: vi.fn(),
  createTexture: vi.fn(),
  bindBuffer: vi.fn(),
  bindTexture: vi.fn(),
  bufferData: vi.fn(),
  texImage2D: vi.fn(),
  viewport: vi.fn(),
  clearColor: vi.fn(),
  clear: vi.fn(),
  enable: vi.fn(),
  disable: vi.fn(),
  blendFunc: vi.fn(),
  pixelStorei: vi.fn(),
  getShaderInfoLog: vi.fn(() => ""),
  getProgramInfoLog: vi.fn(() => ""),
  getShaderParameter: vi.fn(() => true),
  getProgramParameter: vi.fn(() => true),
  attachShader: vi.fn(),
  linkProgram: vi.fn(),
  useProgram: vi.fn(),
  deleteShader: vi.fn(),
  deleteProgram: vi.fn(),
  shaderSource: vi.fn(),
  compileShader: vi.fn(),
  createUniformLocation: vi.fn(),
  getUniformLocation: vi.fn(),
  uniform1f: vi.fn(),
  uniform2f: vi.fn(),
  uniform3f: vi.fn(),
  uniform4f: vi.fn(),
  uniformMatrix4fv: vi.fn(),
  getAttribLocation: vi.fn(() => 0),
  enableVertexAttribArray: vi.fn(),
  vertexAttribPointer: vi.fn(),
  drawArrays: vi.fn(),
  drawElements: vi.fn(),
  createRenderbuffer: vi.fn(),
  bindRenderbuffer: vi.fn(),
  renderbufferStorage: vi.fn(),
  createFramebuffer: vi.fn(),
  bindFramebuffer: vi.fn(),
  framebufferTexture2D: vi.fn(),
  framebufferRenderbuffer: vi.fn(),
  checkFramebufferStatus: vi.fn(() => 36053),
  deleteBuffer: vi.fn(),
  deleteTexture: vi.fn(),
  deleteRenderbuffer: vi.fn(),
  deleteFramebuffer: vi.fn(),
};

// Mock canvas getContext
HTMLCanvasElement.prototype.getContext = vi.fn(function (
  this: HTMLCanvasElement,
  contextId: string
) {
  if (contextId === "webgl" || contextId === "webgl2" || contextId === "experimental-webgl") {
    return mockWebGLContext;
  }
  return null;
}) as any;

describe("ThreeCanvas", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it("renders without crashing", () => {
    const { container } = render(
      <ThreeCanvas>
        <TestScene />
      </ThreeCanvas>
    );
    expect(container).toBeTruthy();
  });

  it("renders canvas element", () => {
    const { container } = render(
      <ThreeCanvas>
        <TestScene />
      </ThreeCanvas>
    );
    const canvas = container.querySelector("canvas");
    expect(canvas).toBeTruthy();
  });

  it("applies custom className", () => {
    const { container } = render(
      <ThreeCanvas className="custom-class">
        <TestScene />
      </ThreeCanvas>
    );
    const wrapper = container.querySelector(".custom-class");
    expect(wrapper).toBeTruthy();
  });

  it("renders children inside canvas", () => {
    const { container } = render(
      <ThreeCanvas>
        <TestScene />
        <SceneLights />
      </ThreeCanvas>
    );
    expect(container).toBeTruthy();
  });

  it("has default width and height classes", () => {
    const { container } = render(
      <ThreeCanvas>
        <TestScene />
      </ThreeCanvas>
    );
    const wrapper = container.querySelector(".w-full.h-full");
    expect(wrapper).toBeTruthy();
  });
});

describe("TestScene", () => {
  it("renders without crashing", () => {
    const { container } = render(
      <ThreeCanvas>
        <TestScene />
      </ThreeCanvas>
    );
    expect(container).toBeTruthy();
  });
});

describe("SceneLights", () => {
  it("renders without crashing", () => {
    const { container } = render(
      <ThreeCanvas>
        <SceneLights />
      </ThreeCanvas>
    );
    expect(container).toBeTruthy();
  });
});

describe("3D Setup Integration", () => {
  it("renders complete scene with lights and objects", () => {
    const { container } = render(
      <ThreeCanvas>
        <SceneLights />
        <TestScene />
      </ThreeCanvas>
    );
    expect(container).toBeTruthy();
    const canvas = container.querySelector("canvas");
    expect(canvas).toBeTruthy();
  });
});
