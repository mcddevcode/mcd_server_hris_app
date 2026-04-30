export class FileValidationConfig {
  maxSize?: number;
  allowExtension?: ('docx' | 'jpeg' | 'jpg' | 'png' | 'pdf')[];
  dest: string;
  required?: boolean;
}
