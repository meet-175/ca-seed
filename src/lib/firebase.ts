import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import firebaseConfig from '../../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

let firestoreClientPromise: Promise<{
  fs: typeof import('firebase/firestore');
  db: import('firebase/firestore').Firestore;
}> | null = null;

export function loadFirestore() {
  if (!firestoreClientPromise) {
    firestoreClientPromise = import('firebase/firestore').then((fs) => ({
      fs,
      db: fs.initializeFirestore(
        app,
        {
          experimentalForceLongPolling: true,
        },
        firebaseConfig.firestoreDatabaseId
      ),
    }));
  }
  return firestoreClientPromise;
}
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  code?: string;
  operationType: OperationType;
  path: string | null;
}

function redactPath(path: string | null): string | null {
  if (!path) return null;
  // Mask user IDs inside paths like users/<uid>/...
  return path.replace(/^(users\/)[^/]+/, '$1[redacted]');
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const code =
    typeof error === 'object' && error !== null && 'code' in error
      ? String((error as { code: unknown }).code)
      : undefined;
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    ...(code ? { code } : {}),
    operationType,
    path: redactPath(path),
  };
  console.error('Firestore operation failed:', errInfo.operationType, errInfo.code ?? 'error');
  throw new Error(errInfo.error || 'Unable to complete database request.');
}
