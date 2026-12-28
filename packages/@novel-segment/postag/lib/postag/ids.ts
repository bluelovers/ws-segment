/**
 * 詞性標記列舉 (POS Tag Enumeration)
 *
 * 定義斷詞系統中使用的詞性標記類型。
 * 使用位元旗標 (Bit Flags) 設計，支援多詞性組合。
 * 每個詞性使用獨立的位元位置，可透過位元運算進行組合與判斷。
 *
 * @module @novel-segment/postag
 */
export enum POSTAG
{
	/**
	 * 錯字 (Bad Character)
	 *
	 * 標記為錯誤或無法識別的字元。
	 */
	BAD = 0x80000000,

	/**
	 * 形容詞 / 形語素 (Adjective / Adjective Morpheme)
	 *
	 * 用於修飾名詞，表示性質、狀態或特徵的詞。
	 */
	D_A = 0x40000000,

	/**
	 * 區別詞 / 區別語素 (Distinguishing Word / Distinguishing Morpheme)
	 *
	 * 用於區分事物類別或屬性的詞。
	 */
	D_B = 0x20000000,

	/**
	 * 連詞 / 連語素 (Conjunction / Conjunction Morpheme)
	 *
	 * 用於連接詞、短語或句子的詞。
	 */
	D_C = 0x10000000,

	/** --- */

	/**
	 * 副詞 / 副語素 (Adverb / Adverb Morpheme)
	 *
	 * 用於修飾動詞、形容詞或其他副詞的詞。
	 */
	D_D = 0x08000000,

	/**
	 * 嘆詞 / 嘆語素 (Interjection / Interjection Morpheme)
	 *
	 * 表示情感、語氣或呼喚的詞。
	 */
	D_E = 0x04000000,

	/**
	 * 方位詞 / 方位語素 (Locality Word / Locality Morpheme)
	 *
	 * 表示方向、位置關係的詞。
	 */
	D_F = 0x02000000,

	/**
	 * 成語 (Idiom)
	 *
	 * 固定的四字或多年習用語。
	 */
	D_I = 0x01000000,

	/** --- */

	/**
	 * 習語 (Idiomatic Phrase)
	 *
	 * 類似成語或者曖昧無法分明的用語。
	 */
	D_L = 0x00800000,

	/**
	 * 數詞 / 數語素 (Numeral / Numeral Morpheme)
	 *
	 * 可以與其他數詞或者量詞合併的詞。
	 */
	A_M = 0x00400000,

	/**
	 * 數量詞 (Numeral-Quantifier Compound)
	 *
	 * 數詞與量詞的組合。
	 */
	D_MQ = 0x00200000,

	/**
	 * 名詞 / 名語素 (Noun / Noun Morpheme)
	 *
	 * 表示人、事物、地點或抽象概念的詞。
	 */
	D_N = 0x00100000,

	/** --- */

	/**
	 * 擬聲詞 (Onomatopoeia)
	 *
	 * 模仿聲音的詞。
	 */
	D_O = 0x00080000,

	/**
	 * 介詞 (Preposition)
	 *
	 * 用於表示詞語之間關係的詞。
	 */
	D_P = 0x00040000,

	/**
	 * 量詞 / 量語素 (Quantifier / Quantifier Morpheme)
	 *
	 * 可以與數詞合併的詞。
	 */
	A_Q = 0x00020000,

	/**
	 * 代詞 / 代語素 (Pronoun / Pronoun Morpheme)
	 *
	 * 代替名詞或其他詞類的詞。
	 */
	D_R = 0x00010000,

	/** --- */

	/**
	 * 處所詞 (Location Word)
	 *
	 * 表示處所、地點的詞。
	 */
	D_S = 0x00008000,

	/**
	 * 時間詞 (Time Word)
	 *
	 * 表示時間概念的詞。
	 */
	D_T = 0x00004000,

	/**
	 * 助詞 / 助語素 (Particle / Particle Morpheme)
	 *
	 * 表示語法關係或語氣的虛詞。
	 */
	D_U = 0x00002000,

	/**
	 * 動詞 / 動語素 (Verb / Verb Morpheme)
	 *
	 * 表示動作、行為或狀態的詞。
	 */
	D_V = 0x00001000,

	/** --- */

	/**
	 * 標點符號 (Punctuation)
	 *
	 * 各種標點符號。
	 */
	D_W = 0x00000800,

	/**
	 * 非語素字 (Non-morpheme Character)
	 *
	 * 不構成獨立語素的字。
	 */
	D_X = 0x00000400,

	/**
	 * 語氣詞 / 語氣語素 (Modal Particle / Modal Particle Morpheme)
	 *
	 * 表示語氣或情感的虛詞。
	 */
	D_Y = 0x00000200,

	/**
	 * 狀態詞 (Status Word)
	 *
	 * 表示狀態的詞。
	 */
	D_Z = 0x00000100,

	/** --- */

	/**
	 * 人名
	 * Person Name
	 *
	 * 人物姓名。
	 * Names of people.
	 */
	A_NR = 0x00000080,

	/**
	 * 地名
	 * Place Name
	 *
	 * 地理位置名稱。
	 * Names of geographical locations.
	 */
	A_NS = 0x00000040,

	/**
	 * 機構團體
	 * Organization Name
	 *
	 * 組織、機構、團體名稱。
	 * Names of organizations, institutions, or groups.
	 */
	A_NT = 0x00000020,

	/**
	 * 外文字符
	 * Foreign Character
	 *
	 * 非中文的外文字元。
	 * Non-Chinese foreign characters.
	 */
	A_NX = 0x00000010,

	// ---

	/**
	 * 其他專名
	 * Other Proper Noun
	 *
	 * 不屬於上述類別的專有名詞。
	 * Proper nouns not belonging to the above categories.
	 */
	A_NZ = 0x00000008,

	/**
	 * 前接成分
	 * Prefix
	 *
	 * 詞的前綴成分。
	 * Prefix component of words.
	 */
	D_ZH = 0x00000004,

	/**
	 * 後接成分
	 * Suffix
	 *
	 * 詞的後綴成分。
	 * Suffix component of words.
	 */
	D_K = 0x00000002,

	/**
	 * 網址、郵箱地址
	 * URL / Email Address
	 *
	 * 網路相關的地址格式。
	 * Internet-related address formats.
	 */
	URL = 0x00000001,

	/**
	 * 未知詞性
	 * Unknown POS
	 *
	 * 無法確定詞性的詞。
	 * Words with undeterminable part of speech.
	 */
	UNK = 0x00000000,
}

export default POSTAG;
