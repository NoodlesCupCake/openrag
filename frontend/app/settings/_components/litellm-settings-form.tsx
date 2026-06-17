import { useFormContext } from "react-hook-form";
import { LabelWrapper } from "@/components/label-wrapper";
import { Input } from "@/components/ui/input";

export interface LiteLLMSettingsFormData {
  baseUrl: string;
  apiKey: string;
}

export function LiteLLMSettingsForm({
  modelsError,
  isLoadingModels,
}: {
  modelsError?: Error | null;
  isLoadingModels?: boolean;
}) {
  const {
    register,
    formState: { errors },
  } = useFormContext<LiteLLMSettingsFormData>();

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <LabelWrapper
          label="LiteLLM base URL"
          helperText="Base URL of your LiteLLM proxy"
          required
          id="base-url"
        >
          <Input
            {...register("baseUrl", {
              required: "Base URL is required",
            })}
            className={
              errors.baseUrl || modelsError ? "!border-destructive" : ""
            }
            id="base-url"
            type="text"
            placeholder="https://gpt.mfec.co.th/litellm"
          />
        </LabelWrapper>
        {errors.baseUrl && (
          <p className="text-sm text-destructive">{errors.baseUrl.message}</p>
        )}
      </div>
      <div className="space-y-2">
        <LabelWrapper
          label="LiteLLM API key"
          helperText="API key used to authenticate with the proxy"
          required
          id="api-key"
        >
          <Input
            {...register("apiKey", {
              required: "API key is required",
            })}
            className={
              errors.apiKey || modelsError ? "!border-destructive" : ""
            }
            id="api-key"
            type="password"
            autoComplete="new-password"
            placeholder="sk-..."
          />
        </LabelWrapper>
        {errors.apiKey && (
          <p className="text-sm text-destructive">{errors.apiKey.message}</p>
        )}
        {isLoadingModels && (
          <p className="text-sm text-muted-foreground">
            Validating configuration...
          </p>
        )}
        {modelsError && (
          <p className="text-sm text-destructive">
            Connection failed. Check your base URL and API key.
          </p>
        )}
      </div>
      <p className="text-sm text-muted-foreground">
        After saving, type your LiteLLM language and embedding model names in
        the Settings page. Model names are passed through to your proxy.
      </p>
    </div>
  );
}
