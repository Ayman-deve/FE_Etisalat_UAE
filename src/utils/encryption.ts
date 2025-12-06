// Simple encryption utility for sessionID (timestamp + ID)
export class EncryptionUtil {
  static encryptSessionId(timestamp: number, studentId: string): string {
    // Simple base64 encoding of timestamp + studentId
    const combined = `${timestamp}_${studentId}`;
    return btoa(combined);
  }

  static decryptSessionId(encrypted: string): { timestamp: number; studentId: string } | null {
    try {
      const decrypted = atob(encrypted);
      const [timestamp, studentId] = decrypted.split('_');
      return {
        timestamp: parseInt(timestamp, 10),
        studentId: studentId || '',
      };
    } catch {
      return null;
    }
  }
}

