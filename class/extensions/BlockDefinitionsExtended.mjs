// @ts-check
import { SmartBuffer } from "smart-buffer"
import { DataTypes } from "../DataTypes.mjs"
import { BaseExtension } from "../BaseExtension.mjs"
/** @import {Client} from "../Client.mjs" */
/** @import {ExtendedBlockDefinition} from "./BlockDefinitionsExtended.types.mts" */

/** I define BlockDefinitionsExt. */
export class BlockDefinitionsExtended extends BaseExtension {
	/**@param {Client} client
	 * @param {number} version
	 */
	constructor(client, version) {
		super(client, version)
	}
	static defineBlockPacketIdentifier = 0x25
	/** @param {ExtendedBlockDefinition} block */
	defineBlock(block) {
		const buffer = new SmartBuffer({ size: 88 }).writeUInt8(BlockDefinitionsExtended.defineBlockPacketIdentifier)
		buffer.writeUInt8(block.id)
		buffer.writeBuffer(DataTypes.padString(block.name ?? ""))
		buffer.writeUInt8(block.collision ?? 2)
		buffer.writeUInt8(block.speed ?? 128)
		buffer.writeUInt8(block.topTexture ?? 0)
		buffer.writeUInt8(block.leftTexture ?? 0)
		buffer.writeUInt8(block.rightTexture ?? 0)
		buffer.writeUInt8(block.frontTexture ?? 0)
		buffer.writeUInt8(block.backTexture ?? 0)
		buffer.writeUInt8(block.bottomTexture ?? 0)
		buffer.writeUInt8(block.transmitLight ?? 0)
		buffer.writeUInt8(block.walkSound ?? 0)
		buffer.writeUInt8(block.fullBright ?? 0)
		buffer.writeUInt8(block.minX ?? 0)
		buffer.writeUInt8(block.minY ?? 0)
		buffer.writeUInt8(block.minZ ?? 0)
		buffer.writeUInt8(block.maxX ?? 16)
		buffer.writeUInt8(block.maxY ?? 16)
		buffer.writeUInt8(block.maxZ ?? 16)
		buffer.writeUInt8(block.draw ?? 0)
		buffer.writeUInt8(block.fogDensity ?? 0)
		buffer.writeUInt8(block.fogR ?? 0)
		buffer.writeUInt8(block.fogG ?? 0)
		buffer.writeUInt8(block.fogB ?? 0)
		this.client.socket.write(buffer.toBuffer())
	}
}

export default BlockDefinitionsExtended
