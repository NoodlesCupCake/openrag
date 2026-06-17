import type { Dispatch, SetStateAction } from "react";
import { useState } from "react";
import { LabelInput } from "@/components/label-input";
import type { OnboardingVariables } from "../../api/mutations/useOnboardingMutation";
import { useUpdateSettings } from "../_hooks/useUpdateSettings";

export function LiteLLMOnboarding({
  setSettings,
  isEmbedding = false,
  existingEndpoint,
  hasEnvApiKey = false,
}: {
  setSettings: Dispatch<SetStateAction<OnboardingVariables>>;
  setIsLoadingModels?: (isLoading: boolean) => void;
  isEmbedding?: boolean;
  existingEndpoint?: string;
  hasEnvApiKey?: boolean;
}) {
  const [endpoint, setEndpoint] = useState(
    existingEndpoint || "https://gpt.mfec.co.th/litellm",
  );
  const [apiKey, setApiKey] = useState("");
  const [model, setModel] = useState("");

  // LiteLLM model names are free-text and passed straight through to the proxy.
  useUpdateSettings(
    "litellm",
    {
      apiKey,
      endpoint,
      languageModel: isEmbedding ? undefined : model,
      embeddingModel: isEmbedding ? model : undefined,
    },
    setSettings,
    isEmbedding,
  );

  return (
    <div className="space-y-4">
      <div className="space-y-1">
        <LabelInput
          label="LiteLLM Base URL"
          helperText="Base URL of your LiteLLM proxy"
          id="litellm-endpoint"
          required
          placeholder="https://gpt.mfec.co.th/litellm"
          value={endpoint}
          onChange={(e) => setEndpoint(e.target.value)}
        />
      </div>
      <div className="space-y-1">
        <LabelInput
          label="LiteLLM API key"
          helperText="API key used to authenticate with the proxy"
          id="litellm-api-key"
          required
          type="password"
          autoComplete="new-password"
          placeholder={hasEnvApiKey ? "••••••••••••••••••••" : "sk-..."}
          value={apiKey}
          onChange={(e) => setApiKey(e.target.value)}
        />
      </div>
      <div className="space-y-1">
        <LabelInput
          label={isEmbedding ? "Embedding model" : "Language model"}
          helperText={
            isEmbedding
              ? "Exact embedding model name as exposed by your proxy"
              : "Exact model name as exposed by your proxy"
          }
          id="litellm-model"
          required
          placeholder={isEmbedding ? "text-embedding-3-large" : "gpt-4o"}
          value={model}
          onChange={(e) => setModel(e.target.value)}
        />
      </div>
    </div>
  );
}
