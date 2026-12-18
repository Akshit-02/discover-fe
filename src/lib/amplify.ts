import { Amplify } from "aws-amplify";
import awsExports from "@/aws-export";

// Import this module for its side effect wherever Cognito is used without the Redux store (the auth screens).
Amplify.configure(awsExports, { ssr: true });
