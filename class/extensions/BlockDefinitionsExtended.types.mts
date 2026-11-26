	/** @todo Yet to be documented. */
export interface ExtendedBlockDefinition {
	id: number
	/** Default is "". */
	name?: string
	/** Default is 2 */
	collision?: number
	/**Default is 128.
	 *
	 * @todo Yet to be documented.
	 */
	speed?: number
	/**Default is 0.
	 *
	 * @todo Yet to be documented.
	 */
	topTexture?: number
	/**Default is 0.
	 *
	 * @todo Yet to be documented.
	 */
	leftTexture?: number
	/**Default is 0.
	 *
	 * @todo Yet to be documented.
	 */
	rightTexture?: number
	/**Default is 0.
	 *
	 * @todo Yet to be documented.
	 */
	frontTexture?: number
	/**Default is 0.
	 *
	 * @todo Yet to be documented.
	 */
	backTexture?: number
	/**Default is 0.
	 *
	 * @todo Yet to be documented.
	 */
	bottomTexture?: number
	/**Default is 0.
	 *
	 * @todo Yet to be documented.
	 */
	transmitLight?: number
	/**Default is 0.
	 *
	 * @todo Yet to be documented.
	 */
	walkSound?: number
	/**Default is 0.
	 *
	 * @todo Yet to be documented.
	 */
	fullBright?: number
	/**Default is 0.
	 *
	 * @todo Yet to be documented.
	 */
	minX?: number
	/**Default is 0.
	 *
	 * @todo Yet to be documented.
	 */
	minY?: number
	/**Default is 0.
	 *
	 * @todo Yet to be documented.
	 */
	minZ?: number
	/**Default is 16.
	 *
	 * @todo Yet to be documented.
	 */
	maxX?: number
	/**Default is 16.
	 *
	 * @todo Yet to be documented.
	 */
	maxY?: number
	/**Default is 16.
	 *
	 * @todo Yet to be documented.
	 */
	maxZ?: number
	/**Default is 0.
	 *
	 * @todo Yet to be documented.
	 */
	draw?: number
	/**Default is 0.
	 *
	 * @todo Yet to be documented.
	 */
	fogDensity?: number
	/**Default is 0.
	 *
	 * @todo Yet to be documented.
	 */
	fogR?: number
	/**Default is 0.
	 *
	 * @todo Yet to be documented.
	 */
	fogG?: number
	/**Default is 0.
	 *
	 * @todo Yet to be documented.
	 */
	fogB?: number
}
