declare module 'react-signature-canvas' {
  import * as React from 'react';

  export interface SignatureCanvasProps {
    canvasProps?: React.CanvasHTMLAttributes<HTMLCanvasElement>;
    clear?: () => void;
    fromDataURL?: (dataURL: string, options?: any) => void;
    toDataURL?: (type?: string, encoderOptions?: number) => string;
    onBegin?: () => void;
    onEnd?: () => void;
    penColor?: string;
    toData?: () => any[];
    fromData?: (points: any[]) => void;
  }

  export default class SignatureCanvas extends React.Component<SignatureCanvasProps> {
    clear(): void;
    isEmpty(): boolean;
    getTrimmedCanvas(): HTMLCanvasElement;
    getCanvas(): HTMLCanvasElement;
    toData(): any[];
    fromData(points: any[]): void;
  }
}
