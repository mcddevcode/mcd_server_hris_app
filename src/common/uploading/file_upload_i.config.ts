import { diskStorage } from 'multer';
import { extname } from 'path';
import { FileInterceptor } from '@nestjs/platform-express';
import { BadRequestException } from '@nestjs/common';

export const fileUploadImageConfig = (fileName: string, { folder }: { folder: string }) => {
  return FileInterceptor(fileName, {
    storage: diskStorage({
      destination: `./uploads/${folder}`, // Folder penyimpanan file
      filename: (req, file, callback) => {
        const filename = `${Date.now()}${extname(file.originalname)}`;
        callback(null, filename);
      },
    }),
    fileFilter: (req, file, callback) => {
      const allowedMimeTypes = ['image/jpeg', 'image/png', 'application/octet-stream'];
      const maxFileSize = 3 * 1024 * 1024; // 3 MB

      // Mengecek apakah tipe MIME file sesuai dengan yang diizinkan
      if (!allowedMimeTypes.includes(file.mimetype)) {
        // Jika tidak sesuai, lemparkan BadRequestException
        return callback(new BadRequestException('Invalid file type. Only images are allowed (jpg, png, gif).'), false);
      }

      // Mengecek apakah ukuran file melebihi batas yang diizinkan
      if (file.size > maxFileSize) {
        return callback(new BadRequestException('File size exceeds the maximum limit of 3MB.'), false);
      }

      // Jika tipe MIME sesuai, lanjutkan dengan upload
      callback(null, true);
    },
  });
};
