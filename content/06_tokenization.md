                    ***Introduction to Tokenization***

    Tokenization is the bridge between human language (text) and LLM computation (numbers). Before any processing can happen, text must be converted into a sequence of integers that the model can work with.

                    *** What is a Token? ***
    A token is the basic unit of text that an LLM processes. Tokens are not words — they are sub-word pieces. The most common tokenization algorithm used in modern LLMs is BPE (Byte-Pair Encoding).

                    ***Token ≠ Word***
    "Tokenization" → 3 tokens: ["Token", "ization" ... wait, actually]: "Token" + "ization" might become ["Token", "iz", "ation"] or ["Tokenization"] depending on how common the word is in training data. Common words = 1 token. Rare words = multiple tokens.

                    **Rough rules of thumb for English text:
        * 1 token ≈ 4 characters
        * 1 token ≈ ¾ of a word
        * 100 tokens ≈ 75 words
        * 1 page of English text ≈ 500–750 tokens

                ** Why Tokenization Matters **

    * Cost: LLM API pricing is per token — every token you send or receive costs money. Efficient prompts = lower bills.

    * Context Limits: Every token consumed by your input leaves fewer tokens for the model's output. Verbose prompts waste context budget.

    * Performance: Token count directly affects inference speed. Fewer input tokens = faster response.

    * Non-English Languages: Languages like Hindi, Arabic, Chinese, and Korean tokenize far less efficiently than English. A Hindi sentence may use 3-5x more tokens than its English equivalent — meaning higher cost for the same content.

    * Code vs Prose: Code often tokenizes more efficiently than prose because programming keywords and patterns are frequent in training data.

            *** How BPE Tokenization Works (Brief) ***

        BPE starts with individual characters as the vocabulary. It then iteratively merges the most frequent pair of consecutive tokens into a single new token, until reaching a target vocabulary size (typically 30,000–100,000 tokens).

        Example: If "er" appears very frequently in training data, it becomes a single token. If "ing" is even more frequent, it becomes a token. Common words like "the," "is," "and" become single tokens immediately. Rare compound words get split into more pieces.

        ***This is why LLMs can struggle with character-level tasks (like "count the r's in strawberry") — the model doesn't see individual characters; it sees tokens that group multiple characters together. The word "strawberry" might be a single token or split as ["straw", "berry"], making character counting non-trivial.

    1.5 ***Token Costs Across Models (April 2026 Pricing)***

        Understanding token costs is essential for production AI systems. Costs are typically quoted per million tokens (1M = 1,000,000 tokens).

        GPT-4o - $2.50 (input/1M tokens) / $10.00 (output/1M tokens)
        GPT-4o mini - $0.15 (input/1M tokens) / $0.60 (output/1M tokens)
        Claude 3.5 Sonnet - $3 (input/1M tokens)/ $15 (output/1M tokens)
        Claude 3 Haiku - $0.25 (input/1M tokens) / $1.25(output/1M tokens)
        Gemini 1.5 Flash - $0.075(input/1M tokens)/ $0.30 (output/1M tokens)
        LLaMA 3 70B (local) - $0(input/1M tokens)/ $0.0(output/1M tokens)

