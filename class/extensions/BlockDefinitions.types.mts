	/** @todo Yet to be documented. */
export interface BlockDefinition {
	/** @todo Yet to be documented. */
	id: number
	/**Default is "".
	 *
	 * @todo Yet to be documented.
	 */
	name?: string
	/**Default is 2.
	 *
	 * @todo Yet to be documented.
	 */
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
	sideTexture?: number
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
	/**Default is 16.
	 *
	 * @todo Yet to be documented.
	 */
	shape?: number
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
