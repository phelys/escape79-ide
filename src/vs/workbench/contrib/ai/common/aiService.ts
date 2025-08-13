// src/vs/workbench/contrib/ai/common/aiService.ts
export interface IAIProvider {
	id: string;
	name: string;
	configure(apiKey: string): void;
	complete(prompt: string): Promise<string>;
	chat(messages: ChatMessage[]): Promise<string>;
}

// Providers disponíveis
class OpenAIProvider implements IAIProvider {
	async complete(prompt: string) {
		// Implementação OpenAI
	}
}

class AnthropicProvider implements IAIProvider {
	async complete(prompt: string) {
		// Implementação Claude
	}
}

class OllamaProvider implements IAIProvider {
	async complete(prompt: string) {
		// Implementação local
	}
}

// Registry de providers
class AIProviderRegistry {
	private providers = new Map<string, IAIProvider>();

	register(provider: IAIProvider) {
		this.providers.set(provider.id, provider);
	}

	getActive(): IAIProvider {
		const config = workspace.getConfiguration('ai');
		const activeProvider = config.get('provider');
		return this.providers.get(activeProvider);
	}
}
